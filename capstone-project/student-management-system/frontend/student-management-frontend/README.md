# Student Management Frontend

React 18 + Vite + React Router single-page app for the Student Management System.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
```

Set `VITE_API_BASE_URL` (see `.env.example`) to the API gateway URL; it defaults to
`http://localhost:8080`.

**Demo Mode:** if the backend cannot be reached, the app falls back to seeded local
data (clearly labelled "Demo Mode" in the header) so the UI can be demonstrated
standalone. Demo accounts: `admin/admin123`, `faculty/faculty123`, `student/student123`,
or use the "Continue in Demo Mode" button on the login page. Demo data is stored in
`localStorage`; clear it from the browser to reset.
