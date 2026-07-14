const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
const path = require('path');
const { MongoClient, ObjectId } = require('mongodb');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ─── MongoDB Setup ────────────────────────────────────────────────────────────
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME   = process.env.MONGO_DB   || 'leave_management_system';

let db;  // shared db handle

async function connectMongoDB() {
  const client = new MongoClient(MONGO_URI);
  await client.connect();
  db = client.db(DB_NAME);
  console.log(`[MongoDB] Connected → ${MONGO_URI}/${DB_NAME}`);
  await seedDatabase();
}

// ─── Seed Data ────────────────────────────────────────────────────────────────
const DEFAULT_STUDENTS = [
  { id:1,  studentId:'711524BCS013', name:'ARUNA P',                   email:'arunap@college.edu',               department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:2,  studentId:'711524BCS014', name:'ARUNAGIRI T',               email:'arunagirit@college.edu',           department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:3,  studentId:'711524BCS015', name:'ARUNJANANI K',              email:'arunjananik@college.edu',          department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:4,  studentId:'711524BCS020', name:'BELCIA M',                  email:'belciam@college.edu',              department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:5,  studentId:'711524BCS023', name:'BOLLADA HEMA KRISHNA SRI',  email:'bolladahemakrishnasri@college.edu',department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:6,  studentId:'711524BCS025', name:'DEEPIKA R',                 email:'deepikar@college.edu',             department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:7,  studentId:'711524BCS026', name:'DEVADARSHINI P',            email:'devadarshinip@college.edu',        department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:8,  studentId:'711524BCS034', name:'DHANU SRI S',               email:'dhanusris@college.edu',            department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:9,  studentId:'711524BCS040', name:'DINESH A',                  email:'dinesha@college.edu',              department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:10, studentId:'711524BCS044', name:'GANGA S',                   email:'gangas@college.edu',               department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:11, studentId:'711524BCS047', name:'GOKUL S',                   email:'gokuls@college.edu',               department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:12, studentId:'711524BCS049', name:'GURU PRASATH C',            email:'guruprasathc@college.edu',         department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:13, studentId:'711524BCS053', name:'HARISH K',                  email:'harishk@college.edu',              department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:14, studentId:'711524BCS054', name:'HARRISON L',                email:'harrisonl@college.edu',            department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:15, studentId:'711524BCS056', name:'HASHINI R',                 email:'hashinir@college.edu',             department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:16, studentId:'711524BCS058', name:'INDRAJIT M',                email:'indrajitm@college.edu',            department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:17, studentId:'711524BCS069', name:'JERMANUS YASIKA M',         email:'jermanusyasikam@college.edu',      department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:18, studentId:'711524BCS071', name:'JEYASRI P',                 email:'jeyasrip@college.edu',             department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:19, studentId:'711524BCS072', name:'KARTHIKEYAN B',             email:'karthikeyanb@college.edu',         department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:20, studentId:'711524BCS076', name:'KAVIYARASU R',              email:'kaviyarasur@college.edu',          department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:21, studentId:'711524BCS077', name:'KEERTHANA V',               email:'keerthanav@college.edu',           department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:22, studentId:'711524BCS078', name:'KEERHIVASAN M',             email:'keerhivasanm@college.edu',         department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:23, studentId:'711524BCS088', name:'MANJUSRI V',                email:'manjusriv@college.edu',            department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:24, studentId:'711524BCS089', name:'MAYILARASI V',              email:'mayilarasiv@college.edu',          department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:25, studentId:'711524BCS094', name:'MOHAMMAD FARMAN',           email:'mohammadfarman@college.edu',       department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:26, studentId:'711524BCS095', name:'MUKESH S',                  email:'mukeshs@college.edu',              department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:27, studentId:'711524BCS097', name:'NANCY S',                   email:'nancys@college.edu',               department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:28, studentId:'711524BCS098', name:'NANDHANA SREE M',           email:'nandhanasreem@college.edu',        department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:29, studentId:'711524BCS099', name:'NANDHINI R',                email:'nandhinir@college.edu',            department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:30, studentId:'711524BCS102', name:'NAVEEN S',                  email:'naveens@college.edu',              department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:31, studentId:'711524BCS103', name:'NEHASRI R',                 email:'nehasrir@college.edu',             department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:32, studentId:'711523BCS104', name:'NIDHIESH M',                email:'nidhieshm@college.edu',            department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:33, studentId:'711524BCS109', name:'NITHIYA SRI R',             email:'nithiyasrir@college.edu',          department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:34, studentId:'711524BCS114', name:'PIRUTHIV PRASATH S',        email:'piruthivprasaths@college.edu',     department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:35, studentId:'711524BCS116', name:'POORNIMA K',                email:'poornimak@college.edu',            department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:36, studentId:'711524BCS117', name:'POOVARASAN S',              email:'poovarasans@college.edu',          department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:37, studentId:'711524BCS119', name:'PRAGADEESWARI R',           email:'pragadeeswarir@college.edu',       department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:38, studentId:'711524BCS121', name:'PRAKAS RAJ S',              email:'prakasrajs@college.edu',           department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:39, studentId:'711524BCS123', name:'PRASHANNA R',               email:'prashannar@college.edu',           department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:40, studentId:'711524BCS125', name:'PRAVEEN KUMAR R',           email:'praveenkumarr@college.edu',        department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:41, studentId:'711524BCS127', name:'PRINCY Y',                  email:'princyy@college.edu',              department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:42, studentId:'711524BCS128', name:'PRIYADHARSHINI M',          email:'priyadharshinim@college.edu',      department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:43, studentId:'711524BCS134', name:'RAGUPATHI M',               email:'ragupathim@college.edu',           department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:44, studentId:'711524BCS139', name:'RAVINKUMAR K',              email:'ravinkumark@college.edu',          department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:45, studentId:'711524BCS141', name:'RENITA ESTHER V',           email:'renitaestherv@college.edu',        department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:46, studentId:'711524BCS145', name:'RUTHRAMURTHI K K',          email:'ruthramurthikk@college.edu',       department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:47, studentId:'711524BCS146', name:'SABARISH P',                email:'sabarishp@college.edu',            department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:48, studentId:'711524BCS147', name:'SANDHIYA K',                email:'sandhiyak@college.edu',            department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:49, studentId:'711524BCS151', name:'SANJAY K',                  email:'sanjayk@college.edu',              department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:50, studentId:'711524BCS162', name:'SIVA RANJAN K',             email:'sivaranjank@college.edu',          department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:51, studentId:'711524BCS162', name:'SIVA SAKTHI J',             email:'sivasakthij@college.edu',          department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:52, studentId:'711524BCS163', name:'SOMESHWAR M',               email:'someshwarm@college.edu',           department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:53, studentId:'711524BCS164', name:'SOUNDAR M',                 email:'soundarm@college.edu',             department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:54, studentId:'711524BCS165', name:'SOWNDARYA R',               email:'sowndaryar@college.edu',           department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:55, studentId:'711524BCS166', name:'SRIMATHI S',                email:'srimathis@college.edu',            department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:56, studentId:'711524BCS168', name:'SRIRAM R',                  email:'sriramr@college.edu',              department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:57, studentId:'711524BCS169', name:'SRIRAMGANAPATHY P K',       email:'sriramganapathypk@college.edu',    department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:58, studentId:'711524BCS175', name:'THAMIZHSELVAN S',           email:'thamizhselvans@college.edu',       department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:59, studentId:'711524BCS182', name:'VIMAL RAJ R',               email:'vimalrajr@college.edu',            department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:60, studentId:'711524BCS187', name:'YAZHINI DEVI P',            email:'yazhinidevip@college.edu',         department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:61, studentId:'711524BCS189', name:'YOGESWARAN S',              email:'yogeswarans@college.edu',          department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:62, studentId:'711524BCS303', name:'BHUVANESH S',               email:'bhuvaneshs@college.edu',           department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:63, studentId:'711524BCS304', name:'DAVID EDWARD C',            email:'davidedwardc@college.edu',         department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:64, studentId:'711524BCS306', name:'GANESHARAJAN S',            email:'ganesharajans@college.edu',        department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:65, studentId:'711524BCS311', name:'KANAGA SURYA KUMARAN S',    email:'kanagasuryakumarans@college.edu',  department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' },
  { id:66, studentId:'711524BCS002', name:'KARUGUVEL MARI A',          email:'karuguvelmaria@college.edu',       department:'Computer Science', password:'Kit123', createdAt:'2024-08-15' }
];

const DEFAULT_ADMINS = [
  { id:1, email:'sriramrajini007@gmail.com', username:'sriramrajini007@gmail.com', password:'Sriram123',
    name:'Admin User', role:'Administrator', department:'Computer Science', employeeId:'ADMIN001', phone:'+91 88765 43210' }
];

const DEFAULT_LEAVES = [
  { leaveId:1, studentId:1, fromDate:'2024-12-20', toDate:'2024-12-24', totalDays:5, reason:"Family function - sister's wedding ceremony", status:'Approved',  appliedDate:'2024-12-15' },
  { leaveId:2, studentId:1, fromDate:'2025-01-10', toDate:'2025-01-12', totalDays:3, reason:'Medical checkup and dental appointment',        status:'Rejected',  appliedDate:'2025-01-05' },
  { leaveId:3, studentId:1, fromDate:'2025-02-14', toDate:'2025-02-14', totalDays:1, reason:'Personal emergency',                            status:'Pending',   appliedDate:'2025-02-10' }
];

async function seedDatabase() {
  const studentsCol = db.collection('students');
  const adminsCol   = db.collection('admins');
  const leavesCol   = db.collection('leaves');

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

// ─── SMTP / OTP Setup ─────────────────────────────────────────────────────────
const smtpHost       = process.env.SMTP_HOST;
const smtpPort       = parseInt(process.env.SMTP_PORT || '587', 10);
const smtpSecure     = process.env.SMTP_SECURE === 'true';
const smtpUser       = process.env.SMTP_USER;
const smtpPassword   = process.env.SMTP_PASSWORD;
const otpSender      = process.env.OTP_SENDER || smtpUser;
const adminEmail     = process.env.ADMIN_EMAIL || 'sriramrajini007@gmail.com';
const otpExpiryMinutes = parseInt(process.env.OTP_EXPIRY_MINUTES || '5', 10);

const transporter = nodemailer.createTransport({
  host: smtpHost, port: smtpPort, secure: smtpSecure,
  auth: { user: smtpUser, pass: smtpPassword }
});

const otpStore = new Map();

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function sendOtpEmail(to, otp) {
  return transporter.sendMail({
    from: otpSender, to,
    subject: 'Your Leave Management System Admin OTP',
    text: `Your verification code is ${otp}. It expires in ${otpExpiryMinutes} minutes.`,
    html: `<p>Your verification code is <strong>${otp}</strong>.</p><p>It expires in ${otpExpiryMinutes} minutes.</p>`
  });
}

// ─── OTP Routes ───────────────────────────────────────────────────────────────
app.post('/api/admin/request-otp', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required.' });
  if (email !== adminEmail) return res.status(401).json({ error: 'Invalid credentials' });

  const otp = generateOtp();
  const expiresAt = Date.now() + otpExpiryMinutes * 60 * 1000;
  otpStore.set(email, { otp, expiresAt });
  console.log(`[DEV] Generated OTP for ${email}: ${otp}`);

  try {
    if (smtpHost === 'smtp.example.com' || !smtpHost) {
      console.log('[DEV] Simulated email send.');
      return res.json({ success: true, message: 'OTP sent (Simulated).' });
    }
    await sendOtpEmail(email, otp);
    return res.json({ success: true, message: 'OTP sent.' });
  } catch (error) {
    console.error('Failed to send email:', error);
    return res.status(500).json({ error: 'Failed to send verification code.' });
  }
});

app.post('/api/admin/verify-otp', (req, res) => {
  const { email, otp } = req.body || {};
  if (!email || !otp) return res.status(400).json({ error: 'Email and OTP are required.' });
  const stored = otpStore.get(email);
  if (!stored) return res.status(401).json({ error: 'OTP expired' });
  if (Date.now() > stored.expiresAt) { otpStore.delete(email); return res.status(401).json({ error: 'OTP expired' }); }
  if (stored.otp !== otp) return res.status(401).json({ error: 'Invalid verification code' });
  otpStore.delete(email);
  return res.json({ success: true, message: 'OTP verified.' });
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
    res.json({ connected: true, database: DB_NAME, uri: MONGO_URI, collections: info });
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
    const col = db.collection('students');
    const last = await col.find().sort({ id: -1 }).limit(1).toArray();
    const newId = last.length ? last[0].id + 1 : 1;
    const student = { ...req.body, id: newId, createdAt: new Date().toISOString().split('T')[0] };
    await col.insertOne(student);
    const { _id, ...safe } = student;
    res.status(201).json(safe);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/students/:id', async (req, res) => {
  try {
    const { _id, id, ...updates } = req.body;
    const result = await db.collection('students').findOneAndUpdate(
      { id: parseInt(req.params.id) }, { $set: updates }, { returnDocument: 'after', projection: { _id: 0, password: 0 } }
    );
    if (!result) return res.status(404).json({ error: 'Student not found' });
    res.json(result);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/api/students/:id', async (req, res) => {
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
    if (status)    filter.status    = status;
    const docs = await db.collection('leaves').find(filter, { projection: { _id: 0 } }).toArray();
    res.json(docs);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/leaves', async (req, res) => {
  try {
    const col = db.collection('leaves');
    const last = await col.find().sort({ leaveId: -1 }).limit(1).toArray();
    const newId = last.length ? last[0].leaveId + 1 : 1;
    const leave = { ...req.body, leaveId: newId, appliedDate: new Date().toISOString().split('T')[0], status: 'Pending' };
    await col.insertOne(leave);
    const { _id, ...safe } = leave;
    res.status(201).json(safe);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/leaves/:leaveId', async (req, res) => {
  try {
    const { _id, leaveId, ...updates } = req.body;
    const result = await db.collection('leaves').findOneAndUpdate(
      { leaveId: parseInt(req.params.leaveId) }, { $set: updates }, { returnDocument: 'after', projection: { _id: 0 } }
    );
    if (!result) return res.status(404).json({ error: 'Leave not found' });
    res.json(result);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/api/leaves/:leaveId', async (req, res) => {
  try {
    const result = await db.collection('leaves').deleteOne({ leaveId: parseInt(req.params.leaveId) });
    if (result.deletedCount === 0) return res.status(404).json({ error: 'Leave not found' });
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── Admins ────────────────────────────────────────────────────────────────────
app.get('/api/admins', async (req, res) => {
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
    app.listen(port, () => {
      console.log(`\n🚀 Server running at http://localhost:${port}`);
      console.log(`📊 MongoDB Viewer  → http://localhost:${port}/db-viewer.html\n`);
    });
  })
  .catch(err => {
    console.error('[MongoDB] Failed to connect:', err.message);
    console.error('Make sure mongod is running on port 27017');
    process.exit(1);
  });
