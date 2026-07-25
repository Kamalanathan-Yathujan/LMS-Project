import { useState } from 'react';
import Modal from '../../components/Modal';
import { initialAdminStudents } from '../../data/mockData';

export default function AdminStudents() {
  const [students, setStudents] = useState(initialAdminStudents);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', program: '', courses: 1 });

  function addStudent(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    setStudents((s) => [...s, { ...form, courses: Number(form.courses) || 1, status: 'Active' }]);
    setForm({ name: '', program: '', courses: 1 });
    setOpen(false);
  }

  function removeStudent(idx) {
    setStudents((s) => s.filter((_, i) => i !== idx));
  }

  return (
    <div className="card">
      <div className="card-head">
        <h3>Manage Students</h3>
        <button className="btn btn-primary btn-sm" onClick={() => setOpen(true)}>+ Add Student</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Program</th>
            <th>Courses</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={s.name + i}>
              <td style={{ fontWeight: 600 }}>{s.name}</td>
              <td>{s.program}</td>
              <td style={{ fontFamily: 'var(--font-mono)' }}>{s.courses}</td>
              <td><span className={`stamp ${s.status === 'Active' ? 'stamp-sage' : 'stamp-coral'}`}>{s.status}</span></td>
              <td>
                <button className="btn btn-outline btn-sm" style={{ marginRight: 6 }}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => removeStudent(i)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal open={open} title="Add New Student" onClose={() => setOpen(false)}>
        <form onSubmit={addStudent}>
          <div className="field">
            <label>Full Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Priya Kumar" autoFocus />
          </div>
          <div className="form-row">
            <div className="field">
              <label>Program</label>
              <input value={form.program} onChange={(e) => setForm({ ...form, program: e.target.value })} placeholder="e.g. BSc IT" />
            </div>
            <div className="field">
              <label>Courses</label>
              <input type="number" min="0" value={form.courses} onChange={(e) => setForm({ ...form, courses: e.target.value })} />
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={() => setOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Add Student</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
