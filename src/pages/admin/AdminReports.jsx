import { adminReports } from '../../data/mockData';

export default function AdminReports() {
  return (
    <div className="card">
      <div className="card-head">
        <h3>Performance Reports</h3>
        <span className="card-sub">Term 2026 / 2027</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Course</th>
            <th>Avg. Score</th>
            <th>Pass Rate</th>
            <th>Trend</th>
          </tr>
        </thead>
        <tbody>
          {adminReports.map((r) => (
            <tr key={r.course}>
              <td style={{ fontWeight: 600 }}>{r.course}</td>
              <td style={{ fontFamily: 'var(--font-mono)' }}>{r.avg}</td>
              <td style={{ fontFamily: 'var(--font-mono)' }}>{r.pass}</td>
              <td>
                <span className={`stamp ${r.trend === 'up' ? 'stamp-sage' : 'stamp-coral'}`}>
                  {r.trend === 'up' ? '▲ Improving' : '▼ Declining'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
