import { useState } from 'react';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import { navConfig } from './data/navConfig';

import StudentDashboard from './pages/student/StudentDashboard';
import StudentCourses from './pages/student/StudentCourses';
import StudentAssignments from './pages/student/StudentAssignments';
import StudentGrades from './pages/student/StudentGrades';
import StudentProfile from './pages/student/StudentProfile';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminStudents from './pages/admin/AdminStudents';
import AdminCourses from './pages/admin/AdminCourses';
import AdminReports from './pages/admin/AdminReports';
import AdminSettings from './pages/admin/AdminSettings';

const studentPages = {
  dashboard: StudentDashboard,
  courses: StudentCourses,
  assignments: StudentAssignments,
  grades: StudentGrades,
  profile: StudentProfile,
};

const adminPages = {
  dashboard: AdminDashboard,
  students: AdminStudents,
  courses: AdminCourses,
  reports: AdminReports,
  settings: AdminSettings,
};

export default function App() {
  const [session, setSession] = useState(null); // { role, email }
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleLogin(role, email) {
    setSession({ role, email });
    setActivePage(navConfig[role][0].id);
  }

  function handleLogout() {
    setSession(null);
  }

  function handleNavigate(pageId) {
    setActivePage(pageId);
    setSidebarOpen(false);
  }

  if (!session) {
    return <Login onLogin={handleLogin} />;
  }

  const pages = session.role === 'admin' ? adminPages : studentPages;
  const ActivePageComponent = pages[activePage] ?? pages.dashboard;

  const user = session.role === 'admin'
    ? { name: 'Admin User', tag: 'ADMINISTRATOR', initial: 'A' }
    : { name: 'Nithushan R.', tag: 'STUDENT', initial: 'N' };

  return (
    <div className="app-shell">
      <Sidebar
        role={session.role}
        activePage={activePage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        open={sidebarOpen}
      />
      <div className="main">
        <Topbar
          role={session.role}
          activePage={activePage}
          user={user}
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
        />
        <div className="page active">
          <ActivePageComponent />
        </div>
      </div>
    </div>
  );
}
