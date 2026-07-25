import { studentGrades } from '../../data/mockData';

export default function StudentGrades() {
  return (
    <div className="card">
      <div className="card-head">
        <h3>Grade Report</h3>
        <span className="card-sub">Term 2026 / 2027</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Course</th>
            <th>Assessment</th>
            <th>Marks</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {studentGrades.map((g) => (
            <tr key={g.course + g.assess}>
              <td>{g.course}</td>
              <td>{g.assess}</td>
              <td style={{ fontFamily: 'var(--font-mono)' }}>{g.marks}</td>
              <td><span className="stamp stamp-teal solid">{g.grade}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
