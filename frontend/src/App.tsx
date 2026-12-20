import { BrowserRouter, Routes, Route, NavLink, Outlet } from 'react-router-dom';
import Home from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import LogoutPage from './pages/LogoutPage';
import UserAccountPage from './pages/UserAccountPage';
import Admin from './pages/AdminPage'
import StudentListPage from './pages/StudentListPage';
import ProfessorListPage from './pages/ProfessorListPage';
import DepartmentListPage from './pages/DepartmentListPage';
import SubjectListPage from './pages/SubjectListPage';
import NotFound from './pages/NotFoundPage';
import FaceDetailPage from './pages/StudentFaceDetailPage';

const StudentAcademic = () => <h2>Student Academic Details</h2>;
const StudentStatistics = () => <h2>Student Statistics</h2>;
const ProfessorStatistics = () => <h2>Professor Statistics</h2>;
const Sessions = () => <h2>Class Sessions</h2>;
const Attendance = () => <h2>Attendance Records</h2>;

const navLinkStyle = ({ isActive }: { isActive: boolean }) => ({
  textDecoration: 'none',
  padding: '0.5rem 0.75rem',
  borderRadius: '4px',
  color: isActive ? '#fff' : '#27272a',
  backgroundColor: isActive ? '#2563eb' : 'transparent',
  fontWeight: isActive ? '600' : 'normal'
});

const Layout = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <nav style={{ display: 'flex', flexDirection: 'row', gap: '0.5rem' }}>
        <NavLink to="/students" end style={navLinkStyle}>Students</NavLink>
        <NavLink to="/students/s1/academic" style={navLinkStyle}>Student Academic</NavLink>
        <NavLink to="/students/s1/statistics" style={navLinkStyle}>Student Statistics</NavLink>
        <NavLink to="/professors" end style={navLinkStyle}>Professors</NavLink>
        <NavLink to="/professors/p1/statistics" style={navLinkStyle}>Professor Statistics</NavLink>
        <NavLink to="/subjects" style={navLinkStyle}>Subjects</NavLink>
        <NavLink to="/departments" style={navLinkStyle}>Departments</NavLink>
        <NavLink to="/sessions" style={navLinkStyle}>Sessions</NavLink>
        <NavLink to="/attendance" style={navLinkStyle}>Attendance</NavLink>

        <NavLink to="/account" style={navLinkStyle}>Account</NavLink>
        <NavLink to="/admin" style={navLinkStyle}>Admin</NavLink>
        <NavLink to="/register" style={navLinkStyle}>Register</NavLink>
        <NavLink to="/login" style={navLinkStyle}>Login</NavLink>
      </nav>
      
      <main style={{ flex: 1, padding: '2rem' }}>
        <Outlet />
      </main>
    </div>
  );
};

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          
          <Route path="students" element={<StudentListPage />} />
          <Route path="students/:student_id/" element={<StudentAcademic />} />
          <Route path="students/:student_id/statistics" element={<StudentStatistics />} /> 
          <Route path="students/:student_id/attendance" element={<StudentAcademic />} />
          <Route path="students/:student_id/enroll-face" element={<FaceDetailPage />} />
          
          <Route path="professors" element={<ProfessorListPage />} />
          <Route path="professors/:professor_id/" element={<ProfessorStatistics />} />
          <Route path="professors/:professor_id/statistics" element={<ProfessorStatistics />} />
          
          <Route path="subjects" element={<SubjectListPage />} />
          <Route path="subjects/:subject_code" element={<SubjectListPage />} />

          <Route path="departments" element={<DepartmentListPage />} />
          <Route path="departments/:department_code" element={<DepartmentListPage />} />
          
          <Route path="sessions" element={<Sessions />} />
          <Route path="attendances" element={<Attendance />} />
          
          <Route path="admin" element={<Admin />} />
          <Route path="account" element={<UserAccountPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="logout" element={<LogoutPage />} />
          
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
