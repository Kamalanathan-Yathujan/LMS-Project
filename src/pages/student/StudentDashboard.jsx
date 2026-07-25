import StatCard from '../../components/StatCard';
import { studentCourses, studentAssignments } from '../../data/mockData';

export default function StudentDashboard() {
  const upcoming = studentAssignments.filter((a) => a.status !== 'Submitted').slice(0, 4);

  return (
    <>
      <div className="stats-grid">
        <StatCard tag="ENROLLED" value="6" label="Active Courses" />
        <StatCard tag="PENDING" value="4" label="Open Assignments" />
        <StatCard tag="AVERAGE" value="87%" label="Grade Average" />
        <StatCard tag="ATTENDANCE" value="94%" label="Term Attendance" />
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-head">
            <h3>Course Progress</h3>
            <span className="card-sub">6 courses this term</span>
          </div>
          {studentCourses.slice(0, 4).map((c) => (
            <div key={c.code} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 7 }}>
                <span style={{ fontWeight: 600 }}>{c.name}</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>{c.progress}%</span>
              </div>
              <div className="ledger">
                <div className="ledger-fill" style={{ width: `${c.progress}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Upcoming Deadlines</h3>
          </div>
          {upcoming.map((a) => (
            <div className="row-item" key={a.title}>
              <div>
                <div className="ri-title">{a.title}</div>
                <div className="ri-sub">{a.course}</div>
              </div>
              <span className={`stamp ${a.status === 'Late' ? 'stamp-coral' : 'stamp-gold'}`}>{a.due}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
