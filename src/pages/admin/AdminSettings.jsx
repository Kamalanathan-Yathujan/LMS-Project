import { useState } from 'react';

export default function AdminSettings() {
  const [form, setForm] = useState({
    institution: 'CINEC Campus',
    year: '2026 / 2027',
    email: 'support@cinec.edu',
  });
  const [saved, setSaved] = useState(false);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
  }

  return (
    <div className="card" style={{ maxWidth: 460 }}>
      <div className="card-head">
        <h3>System Settings</h3>
      </div>
      <div className="field">
        <label>Institution Name</label>
        <input value={form.institution} onChange={(e) => update('institution', e.target.value)} />
      </div>
      <div className="field">
        <label>Academic Year</label>
        <input value={form.year} onChange={(e) => update('year', e.target.value)} />
      </div>
      <div className="field">
        <label>Support Email</label>
        <input value={form.email} onChange={(e) => update('email', e.target.value)} />
      </div>
      <button className="btn btn-primary" onClick={() => setSaved(true)}>Save Settings</button>
      {saved && <span className="stamp stamp-sage solid" style={{ marginLeft: 12 }}>Saved</span>}
    </div>
  );
}
