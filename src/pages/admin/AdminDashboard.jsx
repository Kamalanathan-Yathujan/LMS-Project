import StatCard from '../../components/StatCard';
import { activityFeed, enrollmentTrend } from '../../data/mockData';

export default function AdminDashboard() {
  const max = Math.max(...enrollmentTrend.map((d) => d.value));

  return (
    <>
      <div className="stats-grid">
        <StatCard tag="STUDENTS" value="1,248" label="Total Enrolled" />
        <StatCard tag="COURSES" value="36" label="Active Courses" />
        <StatCard tag="STAFF" value="54" label="Instructors" />
        <StatCard tag="COMPLETION" value="92%" label="Course Completion" />
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-head">
            <h3>Enrollment Trend</h3>
            <span className="card-sub">Last 6 months</span>
          </div>
          <div className="bar-chart">
            {enrollmentTrend.map((d) => (
              <div className="bar-col" key={d.label}>
                <div className="bar-fill" style={{ height: `${(d.value / max) * 100}%` }} />
                <span className="bar-label">{d.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Recent Activity</h3>
          </div>
          {activityFeed.map((a) => (
            <div className="activity-item" key={a.mark}>
              <span className="a-mark">{a.mark}</span>
              <div>
                <div className="a-text">{a.text}</div>
                <div className="a-time">{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
