// File system, streams and buffers demo. Run: npm run demo
const fs = require('node:fs');
const path = require('node:path');
const { pipeline } = require('node:stream/promises');
const { students } = require('./students');

// ---- Buffers: raw binary data, here created from a string ----
const buf = Buffer.from('Student Management System', 'utf8');
console.log('Buffer:', buf);
console.log('Buffer as text:', buf.toString('utf8'), '| length:', buf.length, 'bytes');
console.log('Buffer as JSON:', buf.toJSON());

// ---- File system (synchronous + asynchronous) ----
const outFile = path.join(__dirname, 'students-output.txt');
const lines = students.map(s => `${s.id}. ${s.name} — ${s.department} — ${s.marks} marks`).join('\n');
fs.writeFileSync(outFile, lines + '\n');                       // sync write
console.log('\nWrote', outFile);
fs.readFile(outFile, 'utf8', (err, data) => {                  // async read (callback)
  if (err) throw err;
  console.log('Async read:\n' + data);
});

// ---- Streams: read/write large data in chunks instead of all at once ----
async function streamCopy() {
  const copyFile = path.join(__dirname, 'students-copy.txt');
  await pipeline(fs.createReadStream(outFile), fs.createWriteStream(copyFile));
  const stats = fs.statSync(copyFile);
  console.log(`Streamed copy created: ${copyFile} (${stats.size} bytes)`);
}
streamCopy().catch(err => { console.error(err); process.exit(1); });
