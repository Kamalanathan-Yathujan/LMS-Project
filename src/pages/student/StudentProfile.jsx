import { useState } from 'react';

export default function StudentProfile() {
  const [form, setForm] = useState({
    name: 'Nithushan Raveendran',
    id: 'STU-2026-0142',
    program: 'BSc (Hons) Software Engineering',
    email: 'demo@cinec.edu',
  });
  const [saved, setSaved] = useState(false);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
  }

  return (
    <div className="card" style={{ maxWidth: 460 }}>
      <div className="card-head">
        <h3>My Profile</h3>
      </div>
      <div className="field">
        <label>Full Name</label>
        <input value={form.name} onChange={(e) => update('name', e.target.value)} />
      </div>
      <div className="field">
        <label>Student ID</label>
        <input value={form.id} onChange={(e) => update('id', e.target.value)} />
      </div>
      <div className="field">
        <label>Program</label>
        <input value={form.program} onChange={(e) => update('program', e.target.value)} />
      </div>
      <div className="field">
        <label>Email</label>
        <input value={form.email} onChange={(e) => update('email', e.target.value)} />
      </div>
      <button className="btn btn-primary" onClick={() => setSaved(true)}>Save Changes</button>
      {saved && <span className="stamp stamp-sage solid" style={{ marginLeft: 12 }}>Saved</span>}
    </div>
  );
}
