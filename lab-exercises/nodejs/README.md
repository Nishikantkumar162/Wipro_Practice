# Node.js Lab Exercises

Pure Node.js (built-in modules only — nothing to install).

## Run
```bash
npm start          # HTTP server on http://localhost:3000  (PORT=4000 npm start to change)
npm run demo       # file-system / streams / buffer demo
npm run check      # syntax-check both scripts
```

Try it:
```bash
curl http://localhost:3000/health
curl http://localhost:3000/students
curl http://localhost:3000/students/2
curl "http://localhost:3000/students?department=Computer%20Science"
```

## Files
| File | What it shows |
|---|---|
| `server.js` | `http.createServer`, routing (`/health`, `/students`, `/students/:id`), JSON responses, 404/405 handling |
| `students.js` | A local CommonJS module exported with `module.exports` and imported with `require()` |
| `demos.js` | Buffers, synchronous + asynchronous `fs` read/write, and stream copying with `pipeline` |

## Concepts
- **Modules** — Node splits code into modules. Built-in modules (`http`, `fs`,
  `path`, `stream`) ship with Node; local modules are files you `require()`;
  third-party modules are installed from npm into `node_modules`.
- **npm** — Node's package manager. `package.json` records the project name,
  scripts (`npm start`, `npm run demo`) and dependencies; `npm install`
  downloads them and writes `package-lock.json` for reproducible installs.
  This project needs no dependencies, which keeps it fast and reliable.
- **Buffers** — fixed-size chunks of raw binary data (`Buffer.from(...)`,
  `buf.toString()`, `buf.length`). Used whenever Node handles bytes: files,
  network payloads, `Content-Length` calculation in `server.js`.
- **Streams** — process data piece-by-piece (readable/writable) instead of
  loading it all into memory; ideal for large files. `demos.js` pipes a read
  stream into a write stream with `stream/promises.pipeline`.
- **File system (`fs`)** — read/write files synchronously
  (`writeFileSync`, blocks the event loop — fine for scripts/startup) or
  asynchronously with callbacks/promises (`readFile`), which is preferred in servers.
- **Event loop** — Node handles many requests on one thread by doing I/O
  asynchronously and running callbacks when results are ready.
