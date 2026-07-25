import { useState } from 'react';
import Modal from '../../components/Modal';
import { initialAdminCourses } from '../../data/mockData';

export default function AdminCourses() {
  const [courses, setCourses] = useState(initialAdminCourses);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', code: '', instructor: '', students: 0 });

  function addCourse(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    setCourses((c) => [...c, { ...form, students: Number(form.students) || 0, status: 'Active' }]);
    setForm({ title: '', code: '', instructor: '', students: 0 });
    setOpen(false);
  }

  function removeCourse(idx) {
    setCourses((c) => c.filter((_, i) => i !== idx));
  }

  return (
    <div className="card">
      <div className="card-head">
        <h3>Manage Courses</h3>
        <button className="btn btn-primary btn-sm" onClick={() => setOpen(true)}>+ Add Course</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Course</th>
            <th>Instructor</th>
            <th>Students</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c, i) => (
            <tr key={c.title + i}>
              <td>
                <div style={{ fontWeight: 600 }}>{c.title}</div>
                {c.code && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)' }}>{c.code}</div>}
              </td>
              <td>{c.instructor}</td>
              <td style={{ fontFamily: 'var(--font-mono)' }}>{c.students}</td>
              <td><span className={`stamp ${c.status === 'Active' ? 'stamp-sage' : 'stamp-gold'}`}>{c.status}</span></td>
              <td>
                <button className="btn btn-outline btn-sm" style={{ marginRight: 6 }}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => removeCourse(i)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal open={open} title="Add New Course" onClose={() => setOpen(false)}>
        <form onSubmit={addCourse}>
          <div className="field">
            <label>Course Title</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Cloud Computing" autoFocus />
          </div>
          <div className="form-row">
            <div className="field">
              <label>Course Code</label>
              <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="e.g. CSE-410" />
            </div>
            <div className="field">
              <label>Instructor</label>
              <input value={form.instructor} onChange={(e) => setForm({ ...form, instructor: e.target.value })} placeholder="e.g. Dr. Silva" />
            </div>
          </div>
          <div className="field">
            <label>Enrolled Students</label>
            <input type="number" min="0" value={form.students} onChange={(e) => setForm({ ...form, students: e.target.value })} />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={() => setOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Add Course</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
