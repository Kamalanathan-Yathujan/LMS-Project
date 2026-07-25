export const studentCourses = [
  { code: 'CSE-214', name: 'Data Structures & Algorithms', instructor: 'Dr. Fernando', progress: 78 },
  { code: 'CSE-231', name: 'Database Systems', instructor: 'Ms. Perera', progress: 64 },
  { code: 'DES-108', name: 'UI/UX Design Principles', instructor: 'Mr. De Silva', progress: 91 },
  { code: 'CSE-305', name: 'Software Engineering', instructor: 'Dr. Jayasuriya', progress: 55 },
  { code: 'NET-220', name: 'Computer Networks', instructor: 'Ms. Wickrama', progress: 40 },
  { code: 'MOB-260', name: 'Mobile App Development', instructor: 'Mr. Rathnayake', progress: 70 },
];

export const studentAssignments = [
  { title: 'ER Diagram Submission', course: 'CSE-231 Database Systems', due: '28 Jul 2026', status: 'Pending' },
  { title: 'Sorting Algorithms Report', course: 'CSE-214 Data Structures', due: '30 Jul 2026', status: 'Pending' },
  { title: 'Wireframe Prototype', course: 'DES-108 UI/UX Design', due: '02 Aug 2026', status: 'Submitted' },
  { title: 'SRS Document', course: 'CSE-305 Software Engineering', due: '05 Aug 2026', status: 'Pending' },
  { title: 'Network Topology Task', course: 'NET-220 Computer Networks', due: '20 Jul 2026', status: 'Late' },
];

export const studentGrades = [
  { course: 'CSE-214 Data Structures', assess: 'Midterm Exam', marks: '82 / 100', grade: 'A-' },
  { course: 'CSE-231 Database Systems', assess: 'Lab Assessment', marks: '74 / 100', grade: 'B+' },
  { course: 'DES-108 UI/UX Design', assess: 'Project Review', marks: '95 / 100', grade: 'A+' },
  { course: 'CSE-305 Software Engineering', assess: 'Quiz 2', marks: '68 / 100', grade: 'B' },
];

export const initialAdminStudents = [
  { name: 'Amirthalingam Ajojini', program: 'Bio Systems Engineering', courses: 5, status: 'Active' },
  { name: 'Kasun Perera', program: 'BSc Computer Science', courses: 6, status: 'Active' },
  { name: 'Nadeesha Silva', program: 'BSc Information Technology', courses: 4, status: 'Inactive' },
  { name: 'Tharindu Bandara', program: 'Software Engineering', courses: 6, status: 'Active' },
];

export const initialAdminCourses = [
  { title: 'Data Structures & Algorithms', code: 'CSE-214', instructor: 'Dr. Fernando', students: 210, status: 'Active' },
  { title: 'Database Systems', code: 'CSE-231', instructor: 'Ms. Perera', students: 185, status: 'Active' },
  { title: 'UI/UX Design Principles', code: 'DES-108', instructor: 'Mr. De Silva', students: 140, status: 'Active' },
  { title: 'Computer Networks', code: 'NET-220', instructor: 'Ms. Wickrama', students: 98, status: 'Draft' },
];

export const adminReports = [
  { course: 'Data Structures', avg: '82%', pass: '94%', trend: 'up' },
  { course: 'Database Systems', avg: '76%', pass: '88%', trend: 'up' },
  { course: 'Computer Networks', avg: '65%', pass: '71%', trend: 'down' },
  { course: 'UI/UX Design', avg: '89%', pass: '97%', trend: 'up' },
];

export const activityFeed = [
  { mark: '01', text: 'New course "Cloud Computing" published', time: '2 hours ago' },
  { mark: '02', text: '12 new students enrolled today', time: '5 hours ago' },
  { mark: '03', text: 'Database Systems deadline extended by 3 days', time: 'Yesterday' },
  { mark: '04', text: 'Server maintenance scheduled for Sunday', time: '2 days ago' },
];

export const enrollmentTrend = [
  { label: 'Feb', value: 40 },
  { label: 'Mar', value: 55 },
  { label: 'Apr', value: 48 },
  { label: 'May', value: 70 },
  { label: 'Jun', value: 62 },
  { label: 'Jul', value: 85 },
];
