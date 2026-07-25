import { studentAssignments } from '../../data/mockData';

const stampClass = { Submitted: 'stamp-sage', Late: 'stamp-coral', Pending: 'stamp-gold' };

export default function StudentAssignments() {
  return (
    <div className="card">
      <div className="card-head">
        <h3>My Assignments</h3>
        <span className="card-sub">{studentAssignments.length} total</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Assignment</th>
            <th>Course</th>
            <th>Due Date</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {studentAssignments.map((a) => (
            <tr key={a.title}>
              <td style={{ fontWeight: 600 }}>{a.title}</td>
              <td>{a.course}</td>
              <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>{a.due}</td>
              <td><span className={`stamp ${stampClass[a.status]}`}>{a.status}</span></td>
              <td>
                <button className="btn btn-outline btn-sm">
                  {a.status === 'Submitted' ? 'View' : 'Submit'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
