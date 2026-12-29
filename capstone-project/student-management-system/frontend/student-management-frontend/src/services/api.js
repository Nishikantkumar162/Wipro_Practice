// API client for the gateway (VITE_API_BASE_URL, default http://localhost:8080).
// Demo resilience: if the backend is unreachable (network error / timeout), the app
// switches to a clearly-labelled Demo Mode backed by seeded localStorage data, so the
// UI remains fully demonstrable standalone. HTTP errors (401/403/409...) are NOT
// treated as demo triggers - they are surfaced to the user.
const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export const isDemo = () => localStorage.getItem('sms_demo') === '1';
export const setDemo = (on) => on ? localStorage.setItem('sms_demo', '1') : localStorage.removeItem('sms_demo');

const DEMO_USERS = [
  { username: 'admin', email: 'admin@sms.local', password: 'admin123', role: 'ADMIN' },
  { username: 'faculty', email: 'faculty@sms.local', password: 'faculty123', role: 'FACULTY' },
  { username: 'student', email: 'student@sms.local', password: 'student123', role: 'STUDENT' },
];

function seedDb() {
  const students = [
    { id: 1, rollNumber: 'CS101', name: 'Asha Rao', email: 'asha@sms.local', department: 'CSE', semester: 5, phone: '9876543210', address: 'Hyderabad' },
    { id: 2, rollNumber: 'CS102', name: 'Rahul Verma', email: 'rahul@sms.local', department: 'CSE', semester: 5, phone: '9876543211', address: 'Delhi' },
    { id: 3, rollNumber: 'EC201', name: 'Priya Nair', email: 'priya@sms.local', department: 'ECE', semester: 3, phone: '9876543212', address: 'Kochi' },
    { id: 4, rollNumber: 'ME301', name: 'Arjun Singh', email: 'arjun@sms.local', department: 'MECH', semester: 7, phone: '9876543213', address: 'Jaipur' },
    { id: 5, rollNumber: 'CS103', name: 'Sneha Patil', email: 'sneha@sms.local', department: 'CSE', semester: 5, phone: '9876543214', address: 'Pune' },
    { id: 6, rollNumber: 'EC202', name: 'Kiran Kumar', email: 'kiran@sms.local', department: 'ECE', semester: 3, phone: '9876543215', address: 'Chennai' },
  ];
  const faculty = [
    { id: 1, name: 'Dr. Meena Iyer', email: 'meena@sms.local', department: 'CSE', designation: 'Professor', subject: 'Data Structures' },
    { id: 2, name: 'Prof. Rajesh Gupta', email: 'rajesh@sms.local', department: 'CSE', designation: 'Associate Professor', subject: 'DBMS' },
    { id: 3, name: 'Dr. Sara Thomas', email: 'sara@sms.local', department: 'ECE', designation: 'Assistant Professor', subject: 'Signals' },
    { id: 4, name: 'Prof. Vikram Shah', email: 'vikram@sms.local', department: 'MECH', designation: 'Professor', subject: 'Thermodynamics' },
  ];
  const courses = [
    { id: 1, code: 'CS501', title: 'Data Structures', department: 'CSE', credits: 4, semester: 5, facultyId: 1 },
    { id: 2, code: 'CS502', title: 'Database Management Systems', department: 'CSE', credits: 4, semester: 5, facultyId: 2 },
    { id: 3, code: 'CS503', title: 'Operating Systems', department: 'CSE', credits: 3, semester: 5, facultyId: 1 },
    { id: 4, code: 'EC301', title: 'Signals and Systems', department: 'ECE', credits: 4, semester: 3, facultyId: 3 },
    { id: 5, code: 'ME701', title: 'Thermodynamics', department: 'MECH', credits: 3, semester: 7, facultyId: 4 },
  ];
  const enrollments = [
    { id: 1, studentId: 1, courseId: 1, enrolledOn: '2026-07-01', status: 'ENROLLED' },
    { id: 2, studentId: 1, courseId: 2, enrolledOn: '2026-07-01', status: 'ENROLLED' },
    { id: 3, studentId: 2, courseId: 1, enrolledOn: '2026-07-02', status: 'ENROLLED' },
    { id: 4, studentId: 3, courseId: 4, enrolledOn: '2026-07-02', status: 'ENROLLED' },
    { id: 5, studentId: 5, courseId: 3, enrolledOn: '2026-07-03', status: 'ENROLLED' },
  ];
  const attendance = [];
  let aid = 1;
  for (let d = 1; d <= 10; d++) {
    const date = `2026-11-${String(d).padStart(2, '0')}`;
    attendance.push({ id: aid++, studentId: 1, courseId: 1, date, status: d === 4 ? 'ABSENT' : 'PRESENT' });
    attendance.push({ id: aid++, studentId: 1, courseId: 2, date, status: d === 7 ? 'ABSENT' : 'PRESENT' });
    attendance.push({ id: aid++, studentId: 2, courseId: 1, date, status: d % 3 === 0 ? 'ABSENT' : 'PRESENT' });
  }
  const mkResult = (id, studentId, courseId, internalMarks, externalMarks) => {
    const totalMarks = internalMarks + externalMarks;
    return { id, studentId, courseId, semester: 5, internalMarks, externalMarks, totalMarks, grade: gradeFor(totalMarks) };
  };
  const results = [mkResult(1, 1, 1, 36, 54), mkResult(2, 1, 2, 33, 48), mkResult(3, 2, 1, 28, 41), mkResult(4, 5, 3, 31, 45)];
  const notifications = students.slice(0, 3).map((s, i) => ({
    id: i + 1, eventType: 'StudentRegistered',
    message: JSON.stringify({ eventType: 'StudentRegistered', studentId: s.id, rollNumber: s.rollNumber, name: s.name, department: s.department }),
    receivedAt: '2026-07-01T09:00:00', readFlag: false,
  }));
  return { students, faculty, courses, enrollments, attendance, results, notifications, users: [...DEMO_USERS] };
}

export function gradeFor(total) {
  if (total >= 90) return 'A+'; if (total >= 80) return 'A'; if (total >= 70) return 'B';
  if (total >= 60) return 'C'; if (total >= 50) return 'D'; if (total >= 40) return 'E'; return 'F';
}

function loadDb() {
  try {
    const raw = localStorage.getItem('sms_demo_db');
    if (raw) return JSON.parse(raw);
  } catch { /* reseed below */ }
  const db = seedDb();
  localStorage.setItem('sms_demo_db', JSON.stringify(db));
  return db;
}
function saveDb(db) { localStorage.setItem('sms_demo_db', JSON.stringify(db)); }
const nextId = (rows) => rows.reduce((m, r) => Math.max(m, r.id || 0), 0) + 1;

async function http(path, options = {}) {
  const token = localStorage.getItem('sms_token');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const res = await fetch(`${BASE}${path}`, {
      ...options,
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(options.headers || {}) },
    });
    if (res.status === 204) return null;
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error(data?.message || `Request failed (${res.status})`);
    return data;
  } finally { clearTimeout(timer); }
}
const isNetworkError = (e) => e instanceof TypeError || e.name === 'AbortError';
const unwrap = (data) => (data && Array.isArray(data.content) ? data.content : data);

// Generic resource operations. `resource` is one of the demo DB keys and also maps to
// the REST path below.
const PATHS = {
  students: '/api/students', faculty: '/api/faculty', courses: '/api/courses',
  enrollments: '/api/enrollments', attendance: '/api/attendance', results: '/api/results',
  notifications: '/api/notifications',
};

export async function list(resource, query = '') {
  if (!isDemo()) {
    try { return unwrap(await http(`${PATHS[resource]}?size=100${query}`)); }
    catch (e) { if (!isNetworkError(e)) throw e; setDemo(true); }
  }
  return [...loadDb()[resource]];
}
export async function create(resource, payload) {
  if (!isDemo()) {
    try { return await http(PATHS[resource], { method: 'POST', body: JSON.stringify(payload) }); }
    catch (e) { if (!isNetworkError(e)) throw e; setDemo(true); }
  }
  const db = loadDb();
  const row = { ...payload, id: nextId(db[resource]) };
  if (resource === 'enrollments') {
    if (db.enrollments.some((e) => e.studentId === row.studentId && e.courseId === row.courseId && e.status === 'ENROLLED'))
      throw new Error('Student is already enrolled in this course');
    row.enrolledOn = new Date().toISOString().slice(0, 10); row.status = 'ENROLLED';
  }
  if (resource === 'results') { row.totalMarks = Number(row.internalMarks) + Number(row.externalMarks); row.grade = gradeFor(row.totalMarks); }
  if (resource === 'students')
    db.notifications.unshift({ id: nextId(db.notifications), eventType: 'StudentRegistered',
      message: JSON.stringify({ eventType: 'StudentRegistered', studentId: row.id, rollNumber: row.rollNumber, name: row.name, department: row.department }),
      receivedAt: new Date().toISOString(), readFlag: false });
  db[resource].push(row); saveDb(db);
  return row;
}
export async function update(resource, id, payload) {
  if (!isDemo()) {
    try { return await http(`${PATHS[resource]}/${id}`, { method: 'PUT', body: JSON.stringify(payload) }); }
    catch (e) { if (!isNetworkError(e)) throw e; setDemo(true); }
  }
  const db = loadDb();
  const idx = db[resource].findIndex((r) => r.id === id);
  if (idx < 0) throw new Error('Record not found');
  db[resource][idx] = { ...db[resource][idx], ...payload, id };
  if (resource === 'results') {
    const r = db[resource][idx];
    r.totalMarks = Number(r.internalMarks) + Number(r.externalMarks); r.grade = gradeFor(r.totalMarks);
  }
  saveDb(db);
  return db[resource][idx];
}
export async function remove(resource, id) {
  if (!isDemo()) {
    try { return await http(`${PATHS[resource]}/${id}`, { method: 'DELETE' }); }
    catch (e) { if (!isNetworkError(e)) throw e; setDemo(true); }
  }
  const db = loadDb();
  db[resource] = db[resource].filter((r) => r.id !== id);
  saveDb(db);
  return null;
}
export async function dropEnrollment(id) {
  if (!isDemo()) {
    try { return await http(`/api/enrollments/${id}/drop`, { method: 'PATCH' }); }
    catch (e) { if (!isNetworkError(e)) throw e; setDemo(true); }
  }
  const db = loadDb();
  const row = db.enrollments.find((e) => e.id === id);
  if (row) { row.status = 'DROPPED'; saveDb(db); }
  return row;
}
export async function attendanceSummary(studentId) {
  if (!isDemo()) {
    try { return await http(`/api/attendance/student/${studentId}/summary`); }
    catch (e) { if (!isNetworkError(e)) throw e; setDemo(true); }
  }
  const records = loadDb().attendance.filter((a) => a.studentId === Number(studentId));
  const pct = (rows) => rows.length === 0 ? 0 : Math.round(rows.filter((r) => r.status === 'PRESENT').length * 10000 / rows.length) / 100;
  const byCourse = {};
  records.forEach((r) => { (byCourse[r.courseId] = byCourse[r.courseId] || []).push(r); });
  return {
    studentId: Number(studentId), totalClasses: records.length,
    presentCount: records.filter((r) => r.status === 'PRESENT').length, percentage: pct(records),
    perCourse: Object.entries(byCourse).map(([courseId, rows]) => ({
      courseId: Number(courseId), totalClasses: rows.length,
      presentCount: rows.filter((r) => r.status === 'PRESENT').length, percentage: pct(rows),
    })),
  };
}
export async function studentReport(studentId) {
  if (!isDemo()) {
    try { return await http(`/api/results/student/${studentId}/report`); }
    catch (e) { if (!isNetworkError(e)) throw e; setDemo(true); }
  }
  const results = loadDb().results.filter((r) => r.studentId === Number(studentId));
  const averageTotal = results.length ? Math.round(results.reduce((s, r) => s + r.totalMarks, 0) / results.length * 100) / 100 : 0;
  return { studentId: Number(studentId), results, averageTotal, overallGrade: results.length ? gradeFor(averageTotal) : 'N/A' };
}

// ---------------- auth ----------------
function demoLogin(username, password) {
  const db = loadDb();
  const user = db.users.find((u) => u.username === username && u.password === password);
  if (!user) throw new Error('Invalid username or password (demo accounts: admin/admin123, faculty/faculty123, student/student123)');
  setDemo(true);
  return { token: 'demo-token', username: user.username, email: user.email, role: user.role, demo: true };
}
export async function login(username, password) {
  if (isDemo()) return demoLogin(username, password);
  try {
    const data = await http('/api/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });
    return { ...data, demo: false };
  } catch (e) {
    if (isNetworkError(e)) return demoLogin(username, password);
    throw e;
  }
}
export async function register(payload) {
  if (!isDemo()) {
    try {
      const data = await http('/api/auth/register', { method: 'POST', body: JSON.stringify(payload) });
      return { ...data, demo: false };
    } catch (e) { if (!isNetworkError(e)) throw e; }
  }
  const db = loadDb();
  if (db.users.some((u) => u.username === payload.username)) throw new Error('Username already taken');
  db.users.push(payload); saveDb(db);
  return demoLogin(payload.username, payload.password);
}
export function enterDemoMode() {
  setDemo(true); loadDb();
  return { token: 'demo-token', username: 'admin', email: 'admin@sms.local', role: 'ADMIN', demo: true };
}
