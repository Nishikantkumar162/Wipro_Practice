import { Routes, Route, Outlet } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import BackendPage from './pages/BackendPage.jsx';
import { Home, StudentsLayout, StudentsIndex, StudentDetailPage, Courses, About,
         Exercises, Register, Login, Dashboard, NotFound } from './pages/Pages.jsx';
function Layout() { return (<><Header /><main className="container"><Outlet /></main><Footer /></>); }
export default function App() {
  return (<Routes><Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="students" element={<StudentsLayout />}>
      <Route index element={<StudentsIndex />} />
      <Route path=":id" element={<StudentDetailPage />} />
    </Route>
    <Route path="courses" element={<Courses />} />
    <Route path="about" element={<About />} />
    <Route path="exercises" element={<Exercises />} />
    <Route path="register" element={<Register />} />
    <Route path="backend" element={<BackendPage />} />
    <Route path="login" element={<Login />} />
    <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
    <Route path="*" element={<NotFound />} />
  </Route></Routes>);
}
