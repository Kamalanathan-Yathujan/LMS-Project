import { studentCourses } from '../../data/mockData';

export default function StudentCourses() {
  return (
    <div className="courses-grid">
      {studentCourses.map((c) => (
        <div className="course-card" key={c.code}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span className="code">{c.code}</span>
            <span className="stamp stamp-teal">{c.progress}%</span>
          </div>
          <h4>{c.name}</h4>
          <p className="instructor">Instructor: {c.instructor}</p>
          <div className="ledger">
            <div className="ledger-fill" style={{ width: `${c.progress}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
