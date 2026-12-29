# Student React App — React Lab Exercises

Vite + React 18 + React Router. No other runtime dependencies, no external assets.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview
```
Backend page API base URL: copy `.env.example` to `.env` and set
`VITE_API_BASE_URL` (default `http://localhost:8080/api`). If the backend is
unreachable the page shows clearly-labelled local demo data and CRUD works
in-memory, so the exercise can be demonstrated without a server.

## Exercise → where to see it
| Exercise | File(s) | Route |
|---|---|---|
| Welcome component with student info | `src/components/Welcome.jsx` | `/` |
| Header / Footer / StudentList / StudentDetails, reusable StudentCard, 5 records, composition | `src/components/{Header,Footer,StudentList,StudentDetails,StudentCard}.jsx`, `src/data/students.js` | all pages, `/students` |
| Props (id, name, department, marks) | `StudentCard.jsx` | `/students` |
| useState counter | `src/components/Counter.jsx` | `/exercises` |
| Marks calculator (total, average, pass/fail) | `MarksCalculator.jsx` | `/exercises` |
| Student search with state | `StudentSearch.jsx` | `/students` |
| Events onClick / onChange / onSubmit | Counter, MarksCalculator, RegistrationForm | `/exercises`, `/register` |
| useRef: focus, read value, DOM access | `RefDemo.jsx` | `/exercises` |
| Class lifecycle (DidMount/Update/WillUnmount) + useEffect equivalent | `Lifecycle.jsx` (console logs; mount/unmount toggle) | `/exercises` |
| Registration form: name, roll, email, department, gender; controlled AND uncontrolled; validation (required, email, roll pattern `CS101`); submitted details | `RegistrationForm.jsx` | `/register` |
| withLogger HOC wrapping StudentList and CourseList | `withLogger.jsx`, used in `src/pages/Pages.jsx` | `/exercises` |
| Render props | `RenderProps.jsx` (ToggleProvider) | `/exercises` |
| HOC vs render props vs normal components | comparison table in `Pages.jsx` + below | `/exercises` |
| Router: Home/Students/Courses/About, nested routing, dynamic `/students/:id`, navigation | `src/App.jsx`, `Header.jsx` | `/`, `/students`, `/students/2`, `/courses`, `/about` |
| Context API + AuthContext login/logout, ProtectedRoute, Student Dashboard | `src/context/AuthContext.jsx`, `ProtectedRoute.jsx` | `/login`, `/dashboard` |
| Backend integration: fetch CRUD register/list/update/delete/search, loading + error states, demo fallback | `src/pages/BackendPage.jsx` | `/backend` |

## HOC vs Render Props vs Normal Components
- **Normal components** share behaviour only through props; logic tends to be
  duplicated or lifted into parents. Simplest to read.
- **Higher-Order Components** (`withLogger`) wrap a component and inject
  behaviour/props. Reusable across components, but deep wrapper nesting and
  prop-name collisions can make debugging harder.
- **Render props** pass state to a function-as-child, making the data flow
  explicit and flexible, at the cost of callback nesting in JSX.
- In modern React, custom hooks usually replace both patterns, but HOCs and
  render props remain common in existing codebases (e.g. React Router, Material UI).

## Screenshots (expected outcomes)

Captured by running the application. See also the root [`TEST-RESULTS.md`](../../../TEST-RESULTS.md).

### Home — Welcome component, Header/Footer, routing navigation

![Home — Welcome component, Header/Footer, routing navigation](screenshots/08-react-lab-home.svg)

### Students — StudentList with reusable StudentCard components (props)

![Students — StudentList with reusable StudentCard components (props)](screenshots/09-react-lab-students.svg)

### Exercises — counter, marks calculator, search, useRef, lifecycle, HOC and render props

![Exercises — counter, marks calculator, search, useRef, lifecycle, HOC and render props](screenshots/10-react-lab-exercises.svg)

### Register — controlled and uncontrolled forms with validation

![Register — controlled and uncontrolled forms with validation](screenshots/11-react-lab-register.svg)

### Backend CRUD — API integration with loading/error states and demo fallback

![Backend CRUD — API integration with loading/error states and demo fallback](screenshots/12-react-lab-backend.svg)
