const test = require('node:test');
const assert = require('node:assert/strict');

const BASE_URL = process.env.TEST_BASE_URL || 'http://127.0.0.1:3000';

async function request(path, options = {}) {
    const response = await fetch(`${BASE_URL}${path}`, options);
    const text = await response.text();
    let body = null;
    if (text) {
        try {
            body = JSON.parse(text);
        } catch {
            body = text;
        }
    }
    return { response, body };
}

async function loginAdmin() {
    const { response, body } = await request('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: 'sriramrajini007@gmail.com',
            password: 'Sriram123'
        })
    });
    assert.equal(response.status, 200);
    assert.ok(body.token);
    return body.token;
}

test('database status endpoint reports a live MongoDB connection', async () => {
    const { response, body } = await request('/api/db/status');
    assert.equal(response.status, 200);
    assert.equal(body.connected, true);
    assert.equal(body.database, 'leave_management_system');
});

test('public students API is available', async () => {
    const { response, body } = await request('/api/students');
    assert.equal(response.status, 200);
    assert.ok(Array.isArray(body));
    assert.ok(body.length > 0);
});

test('invalid admin login is rejected', async () => {
    const { response } = await request('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'invalid@example.com', password: 'wrong' })
    });
    assert.equal(response.status, 401);
});

test('admin login returns a reusable session token', async () => {
    const token = await loginAdmin();
    const { response, body } = await request('/api/admin/session', {
        headers: { Authorization: `Bearer ${token}` }
    });
    assert.equal(response.status, 200);
    assert.equal(body.admin.email, 'sriramrajini007@gmail.com');
});

test('leave mutation is unauthorized without an admin session', async () => {
    const list = await request('/api/leaves');
    assert.equal(list.response.status, 200);
    const leaveId = list.body[0]?.leaveId;
    if (!leaveId) return;

    const { response } = await request(`/api/leaves/${leaveId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Approved' })
    });
    assert.equal(response.status, 401);
});

test('leave creation rejects missing fields and invalid date ranges', async () => {
    const missing = await request('/api/leaves', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: 1, reason: 'API audit' })
    });
    assert.equal(missing.response.status, 400);

    const invalid = await request('/api/leaves', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            studentId: 1,
            fromDate: '2026-12-20',
            toDate: '2026-12-19',
            reason: 'API audit invalid range'
        })
    });
    assert.equal(invalid.response.status, 400);
});

test('isolated leave CRUD workflow creates Pending and cleans up by admin', async () => {
    const token = await loginAdmin();
    const stamp = Date.now();
    const { response: createResponse, body: created } = await request('/api/leaves', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            studentId: 1,
            fromDate: '2026-12-20',
            toDate: '2026-12-21',
            reason: `QA isolated leave ${stamp}`
        })
    });
    assert.equal(createResponse.status, 201);
    assert.equal(created.status, 'Pending');

    try {
        const { response: updateResponse, body: updated } = await request(`/api/leaves/${created.leaveId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ status: 'Approved' })
        });
        assert.equal(updateResponse.status, 200);
        assert.equal(updated.status, 'Approved');
    } finally {
        const { response: deleteResponse } = await request(`/api/leaves/${created.leaveId}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
        });
        assert.equal(deleteResponse.status, 200);
    }
});

test('isolated student duplicate and cleanup workflow', async () => {
    const token = await loginAdmin();
    const stamp = Date.now();
    const payload = {
        name: `QA Student ${stamp}`,
        email: `qa-${stamp}@example.test`,
        studentId: `QA-${stamp}`,
        department: 'Computer Science',
        password: 'Test123'
    };

    const { response: createResponse, body: created } = await request('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    assert.equal(createResponse.status, 201);

    try {
        const duplicate = await request('/api/students', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        assert.equal(duplicate.response.status, 409);
    } finally {
        const { response: deleteResponse } = await request(`/api/students/${created.id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
        });
        assert.equal(deleteResponse.status, 200);
    }
});
