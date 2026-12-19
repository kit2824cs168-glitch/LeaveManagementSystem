const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const crypto = require('crypto');
const { MongoClient, ObjectId } = require('mongodb');
const { MongoMemoryServer } = require('mongodb-memory-server');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.get('/favicon.ico', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'public', 'favicon.svg'));
});

function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64);
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
}

function verifyPassword(password, storedPassword) {
  if (typeof storedPassword !== 'string') return false;
  if (storedPassword.startsWith('scrypt$')) {
    const [, saltHex, hashHex] = storedPassword.split('$');
    if (!/^[a-f0-9]{32}$/i.test(saltHex || '') || !/^[a-f0-9]{128}$/i.test(hashHex || '')) return false;
    const expected = Buffer.from(hashHex, 'hex');
    const actual = crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), expected.length);
    return crypto.timingSafeEqual(actual, expected);
  }

  const legacyPassword = Buffer.from(storedPassword);
  const suppliedPassword = Buffer.from(password);
  return legacyPassword.length === suppliedPassword.length && crypto.timingSafeEqual(legacyPassword, suppliedPassword);
}

const adminSessions = new Map();
const adminSessionTtlMs = 8 * 60 * 60 * 1000;

function requireAdminSession(req, res, next) {
  const token = req.get('authorization')?.replace(/^Bearer\s+/i, '');
  const session = token && adminSessions.get(token);
  if (!session || session.expiresAt <= Date.now()) {
    if (token) adminSessions.delete(token);
    return res.status(401).json({ error: 'Admin authentication required.' });
  }
  req.adminSessionToken = token;
  req.admin = session.admin;
  return next();
}

// ─── MongoDB Setup ────────────────────────────────────────────────────────────
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.MONGO_DB || 'leave_management_system';

let db;  // shared db handle
let activeMongoUri = MONGO_URI;

async function connectMongoDB() {
  let mongoUri = MONGO_URI;

  try {
    const client = new MongoClient(mongoUri, { serverSelectionTimeoutMS: 5000 });
    await client.connect();
    db = client.db(DB_NAME);
  } catch (localError) {
    const isLocalUri = /^(mongodb(?:\+srv)?:\/\/)?([^/]*@)?(localhost|127\.0\.0\.1)(:\d+)?/i.test(MONGO_URI);
    if (process.env.MONGO_URI && !isLocalUri) {
      throw localError;
    }

    console.warn('[MongoDB] Local MongoDB unavailable; starting an isolated in-memory database');
    const memoryServer = await MongoMemoryServer.create({ instance: { dbName: DB_NAME } });
    mongoUri = memoryServer.getUri();

    const client = new MongoClient(mongoUri);
    await client.connect();
    db = client.db(DB_NAME);
  }

  activeMongoUri = mongoUri;
  console.log(`[MongoDB] Connected → ${mongoUri}/${DB_NAME}`);
  await seedDatabase();
}

// ─── Seed Data ────────────────────────────────────────────────────────────────
const DEFAULT_STUDENTS = [
  { id: 1, studentId: '711524BCS013', name: 'ARUNA P', email: 'arunap@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 2, studentId: '711524BCS014', name: 'ARUNAGIRI T', email: 'arunagirit@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 3, studentId: '711524BCS015', name: 'ARUNJANANI K', email: 'arunjananik@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 4, studentId: '711524BCS020', name: 'BELCIA M', email: 'belciam@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 5, studentId: '711524BCS023', name: 'BOLLADA HEMA KRISHNA SRI', email: 'bolladahemakrishnasri@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 6, studentId: '711524BCS025', name: 'DEEPIKA R', email: 'deepikar@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 7, studentId: '711524BCS026', name: 'DEVADARSHINI P', email: 'devadarshinip@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 8, studentId: '711524BCS034', name: 'DHANU SRI S', email: 'dhanusris@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 9, studentId: '711524BCS040', name: 'DINESH A', email: 'dinesha@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 10, studentId: '711524BCS044', name: 'GANGA S', email: 'gangas@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 11, studentId: '711524BCS047', name: 'GOKUL S', email: 'gokuls@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 12, studentId: '711524BCS049', name: 'GURU PRASATH C', email: 'guruprasathc@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 13, studentId: '711524BCS053', name: 'HARISH K', email: 'harishk@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 14, studentId: '711524BCS054', name: 'HARRISON L', email: 'harrisonl@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 15, studentId: '711524BCS056', name: 'HASHINI R', email: 'hashinir@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 16, studentId: '711524BCS058', name: 'INDRAJIT M', email: 'indrajitm@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 17, studentId: '711524BCS069', name: 'JERMANUS YASIKA M', email: 'jermanusyasikam@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 18, studentId: '711524BCS071', name: 'JEYASRI P', email: 'jeyasrip@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 19, studentId: '711524BCS072', name: 'KARTHIKEYAN B', email: 'karthikeyanb@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 20, studentId: '711524BCS076', name: 'KAVIYARASU R', email: 'kaviyarasur@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 21, studentId: '711524BCS077', name: 'KEERTHANA V', email: 'keerthanav@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 22, studentId: '711524BCS078', name: 'KEERHIVASAN M', email: 'keerhivasanm@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 23, studentId: '711524BCS088', name: 'MANJUSRI V', email: 'manjusriv@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 24, studentId: '711524BCS089', name: 'MAYILARASI V', email: 'mayilarasiv@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 25, studentId: '711524BCS094', name: 'MOHAMMAD FARMAN', email: 'mohammadfarman@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 26, studentId: '711524BCS095', name: 'MUKESH S', email: 'mukeshs@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 27, studentId: '711524BCS097', name: 'NANCY S', email: 'nancys@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 28, studentId: '711524BCS098', name: 'NANDHANA SREE M', email: 'nandhanasreem@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 29, studentId: '711524BCS099', name: 'NANDHINI R', email: 'nandhinir@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 30, studentId: '711524BCS102', name: 'NAVEEN S', email: 'naveens@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 31, studentId: '711524BCS103', name: 'NEHASRI R', email: 'nehasrir@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 32, studentId: '711523BCS104', name: 'NIDHIESH M', email: 'nidhieshm@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 33, studentId: '711524BCS109', name: 'NITHIYA SRI R', email: 'nithiyasrir@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 34, studentId: '711524BCS114', name: 'PIRUTHIV PRASATH S', email: 'piruthivprasaths@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 35, studentId: '711524BCS116', name: 'POORNIMA K', email: 'poornimak@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 36, studentId: '711524BCS117', name: 'POOVARASAN S', email: 'poovarasans@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 37, studentId: '711524BCS119', name: 'PRAGADEESWARI R', email: 'pragadeeswarir@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 38, studentId: '711524BCS121', name: 'PRAKAS RAJ S', email: 'prakasrajs@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 39, studentId: '711524BCS123', name: 'PRASHANNA R', email: 'prashannar@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 40, studentId: '711524BCS125', name: 'PRAVEEN KUMAR R', email: 'praveenkumarr@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 41, studentId: '711524BCS127', name: 'PRINCY Y', email: 'princyy@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 42, studentId: '711524BCS128', name: 'PRIYADHARSHINI M', email: 'priyadharshinim@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 43, studentId: '711524BCS134', name: 'RAGUPATHI M', email: 'ragupathim@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 44, studentId: '711524BCS139', name: 'RAVINKUMAR K', email: 'ravinkumark@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 45, studentId: '711524BCS141', name: 'RENITA ESTHER V', email: 'renitaestherv@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 46, studentId: '711524BCS145', name: 'RUTHRAMURTHI K K', email: 'ruthramurthikk@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 47, studentId: '711524BCS146', name: 'SABARISH P', email: 'sabarishp@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 48, studentId: '711524BCS147', name: 'SANDHIYA K', email: 'sandhiyak@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 49, studentId: '711524BCS151', name: 'SANJAY K', email: 'sanjayk@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 50, studentId: '711524BCS162', name: 'SIVA RANJAN K', email: 'sivaranjank@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 51, studentId: '711524BCS162', name: 'SIVA SAKTHI J', email: 'sivasakthij@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 52, studentId: '711524BCS163', name: 'SOMESHWAR M', email: 'someshwarm@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 53, studentId: '711524BCS164', name: 'SOUNDAR M', email: 'soundarm@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 54, studentId: '711524BCS165', name: 'SOWNDARYA R', email: 'sowndaryar@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 55, studentId: '711524BCS166', name: 'SRIMATHI S', email: 'srimathis@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 56, studentId: '711524BCS168', name: 'SRIRAM R', email: 'sriramr@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 57, studentId: '711524BCS169', name: 'SRIRAMGANAPATHY P K', email: 'sriramganapathypk@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 58, studentId: '711524BCS175', name: 'THAMIZHSELVAN S', email: 'thamizhselvans@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 59, studentId: '711524BCS182', name: 'VIMAL RAJ R', email: 'vimalrajr@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 60, studentId: '711524BCS187', name: 'YAZHINI DEVI P', email: 'yazhinidevip@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 61, studentId: '711524BCS189', name: 'YOGESWARAN S', email: 'yogeswarans@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 62, studentId: '711524BCS303', name: 'BHUVANESH S', email: 'bhuvaneshs@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 63, studentId: '711524BCS304', name: 'DAVID EDWARD C', email: 'davidedwardc@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 64, studentId: '711524BCS306', name: 'GANESHARAJAN S', email: 'ganesharajans@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 65, studentId: '711524BCS311', name: 'KANAGA SURYA KUMARAN S', email: 'kanagasuryakumarans@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' },
  { id: 66, studentId: '711524BCS002', name: 'KARUGUVEL MARI A', email: 'karuguvelmaria@college.edu', department: 'Computer Science', password: 'Kit123', createdAt: '2024-08-15' }
];

const DEFAULT_ADMINS = [
  {
    id: 1, email: 'sriramrajini007@gmail.com', username: 'sriramrajini007@gmail.com', password: hashPassword('Sriram123'),
    name: 'Admin User', role: 'Administrator', department: 'Computer Science', employeeId: 'ADMIN001', phone: '+91 88765 43210'
  }
];

const DEFAULT_LEAVES = [
  { leaveId: 1, studentId: 1, fromDate: '2024-12-20', toDate: '2024-12-24', totalDays: 5, reason: "Family function - sister's wedding ceremony", status: 'Approved', appliedDate: '2024-12-15' },
  { leaveId: 2, studentId: 1, fromDate: '2025-01-10', toDate: '2025-01-12', totalDays: 3, reason: 'Medical checkup and dental appointment', status: 'Rejected', appliedDate: '2025-01-05' },
  { leaveId: 3, studentId: 1, fromDate: '2025-02-14', toDate: '2025-02-14', totalDays: 1, reason: 'Personal emergency', status: 'Pending', appliedDate: '2025-02-10' }
];

async function seedDatabase() {
  const studentsCol = db.collection('students');
  const adminsCol = db.collection('admins');
  const leavesCol = db.collection('leaves');

  const count = await studentsCol.countDocuments();
  if (count === 0) {
    await studentsCol.insertMany(DEFAULT_STUDENTS);
    console.log(`[MongoDB] Seeded ${DEFAULT_STUDENTS.length} students`);
  } else {
    console.log(`[MongoDB] students collection already has ${count} docs – skipping seed`);
  }

  const adminCount = await adminsCol.countDocuments();
  if (adminCount === 0) {
    await adminsCol.insertMany(DEFAULT_ADMINS);
    console.log('[MongoDB] Seeded 1 admin');
  }

  const leaveCount = await leavesCol.countDocuments();
  if (leaveCount === 0) {
    await leavesCol.insertMany(DEFAULT_LEAVES);
    console.log(`[MongoDB] Seeded ${DEFAULT_LEAVES.length} leave records`);
  }
}

// ─── Admin Password Authentication ────────────────────────────────────────────
app.post('/api/admin/login', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required.' });

  try {
    const admin = await db.collection('admins').findOne({ $or: [{ email }, { username: email }] });
    if (!admin || !verifyPassword(password, admin.password)) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    if (!admin.password.startsWith('scrypt$')) {
      admin.password = hashPassword(password);
      await db.collection('admins').updateOne({ _id: admin._id }, { $set: { password: admin.password } });
    }

    const { _id, password: _password, ...safeAdmin } = admin;
    const token = crypto.randomBytes(32).toString('hex');
    adminSessions.set(token, { admin: safeAdmin, expiresAt: Date.now() + adminSessionTtlMs });
    return res.json({ admin: safeAdmin, token });
  } catch (error) {
    console.error('Admin login failed:', error);
    return res.status(500).json({ error: 'Unable to sign in right now.' });
  }
});

app.get('/api/admin/session', requireAdminSession, (req, res) => {
  res.json({ admin: req.admin });
});

app.post('/api/admin/logout', (req, res) => {
  const token = req.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (token) adminSessions.delete(token);
  res.json({ success: true });
});

// ─── MongoDB API Routes ───────────────────────────────────────────────────────

// DB Status
app.get('/api/db/status', async (req, res) => {
  try {
    await db.command({ ping: 1 });
    const collections = await db.listCollections().toArray();
    const info = {};
    for (const col of collections) {
      info[col.name] = await db.collection(col.name).countDocuments();
    }
    res.json({ connected: true, database: DB_NAME, uri: activeMongoUri, collections: info });
  } catch (e) {
    res.status(500).json({ connected: false, error: e.message });
  }
});

// ── Students ──────────────────────────────────────────────────────────────────
app.get('/api/students', async (req, res) => {
  try {
    const docs = await db.collection('students').find({}, { projection: { _id: 0, password: 0 } }).toArray();
    res.json(docs);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/students/:id', async (req, res) => {
  try {
    const doc = await db.collection('students').findOne({ id: parseInt(req.params.id) }, { projection: { _id: 0, password: 0 } });
    if (!doc) return res.status(404).json({ error: 'Student not found' });
    res.json(doc);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/students', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const studentId = String(req.body?.studentId || '').trim();
    if (!name || !email || !studentId) {
      return res.status(400).json({ error: 'Name, email, and studentId are required.' });
    }

    const col = db.collection('students');
    if (await col.findOne({ $or: [{ email }, { studentId }] })) {
      return res.status(409).json({ error: 'A student with this email or studentId already exists.' });
    }
    const last = await col.find().sort({ id: -1 }).limit(1).toArray();
    const newId = last.length ? last[0].id + 1 : 1;
    const student = { ...req.body, id: newId, createdAt: new Date().toISOString().split('T')[0] };
    await col.insertOne(student);
    const { _id, ...safe } = student;
    res.status(201).json(safe);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/students/:id', requireAdminSession, async (req, res) => {
  try {
    const { _id, id, ...updates } = req.body;
    const result = await db.collection('students').findOneAndUpdate(
      { id: parseInt(req.params.id) }, { $set: updates }, { returnDocument: 'after', projection: { _id: 0, password: 0 } }
    );
    if (!result) return res.status(404).json({ error: 'Student not found' });
    res.json(result);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/api/students/:id', requireAdminSession, async (req, res) => {
  try {
    const result = await db.collection('students').deleteOne({ id: parseInt(req.params.id) });
    if (result.deletedCount === 0) return res.status(404).json({ error: 'Student not found' });
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── Leaves ────────────────────────────────────────────────────────────────────
app.get('/api/leaves', async (req, res) => {
  try {
    const { studentId, status } = req.query;
    const filter = {};
    if (studentId) filter.studentId = parseInt(studentId);
    if (status) filter.status = status;
    const docs = await db.collection('leaves').find(filter, { projection: { _id: 0 } }).toArray();
    res.json(docs);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/leaves', async (req, res) => {
  try {
    const fromDate = String(req.body?.fromDate || '').trim();
    const toDate = String(req.body?.toDate || '').trim();
    const reason = String(req.body?.reason || '').trim();
    const studentId = Number(req.body?.studentId);
    if (!Number.isInteger(studentId) || !fromDate || !toDate || !reason) {
      return res.status(400).json({ error: 'studentId, fromDate, toDate, and reason are required.' });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fromDate) || !/^\d{4}-\d{2}-\d{2}$/.test(toDate) || toDate < fromDate) {
      return res.status(400).json({ error: 'Invalid leave date range.' });
    }

    const col = db.collection('leaves');
    const last = await col.find().sort({ leaveId: -1 }).limit(1).toArray();
    const newId = last.length ? last[0].leaveId + 1 : 1;
    const leave = { ...req.body, leaveId: newId, appliedDate: new Date().toISOString().split('T')[0], status: 'Pending' };
    await col.insertOne(leave);
    const { _id, ...safe } = leave;
    res.status(201).json(safe);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/leaves/:leaveId', requireAdminSession, async (req, res) => {
  try {
    const { _id, leaveId, ...updates } = req.body;
    if (updates.status && !['Pending', 'Mentor Approved', 'HOD Approved', 'Approved', 'Rejected', 'Cancelled'].includes(updates.status)) {
      return res.status(400).json({ error: 'Invalid leave status.' });
    }
    const result = await db.collection('leaves').findOneAndUpdate(
      { leaveId: parseInt(req.params.leaveId) }, { $set: updates }, { returnDocument: 'after', projection: { _id: 0 } }
    );
    if (!result) return res.status(404).json({ error: 'Leave not found' });
    res.json(result);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/api/leaves/:leaveId', requireAdminSession, async (req, res) => {
  try {
    const result = await db.collection('leaves').deleteOne({ leaveId: parseInt(req.params.leaveId) });
    if (result.deletedCount === 0) return res.status(404).json({ error: 'Leave not found' });
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── Admins ────────────────────────────────────────────────────────────────────
app.get('/api/admins', requireAdminSession, async (req, res) => {
  try {
    const docs = await db.collection('admins').find({}, { projection: { _id: 0, password: 0 } }).toArray();
    res.json(docs);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── Generic collection viewer (for db-viewer page) ───────────────────────────
app.get('/api/db/collections', async (req, res) => {
  try {
    const cols = await db.listCollections().toArray();
    res.json(cols.map(c => c.name));
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/db/collection/:name', async (req, res) => {
  try {
    const docs = await db.collection(req.params.name).find({}).toArray();
    res.json(docs.map(d => { const { _id, ...rest } = d; return { _id: _id.toString(), ...rest }; }));
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─── Start ────────────────────────────────────────────────────────────────────
const port = parseInt(process.env.PORT || '3000', 10);

connectMongoDB()
  .then(() => {
    app.listen(port, async () => {
      console.log(`🚀 Server running at http://localhost:${port}`);
      console.log(`📊 MongoDB Viewer → http://localhost:${port}/db-viewer.html`);

      const { default: open } = await import("open");
      await open(`http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });