import { useState } from 'react';

export default function Login({ onLogin }) {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('demo@cinec.edu');
  const [password, setPassword] = useState('demo1234');

  function handleSubmit(e) {
    e.preventDefault();
    onLogin(role, email);
  }

  return (
    <div className="login-screen">
      <div className="login-side">
        <div className="brand-mark">
          <div className="ring">M</div>
          <span>CINEC</span>
        </div>
        <div>
          <p className="quote">
            Every course is a <em>margin</em> — leave your notes,
            track your progress, and hand nothing in late.
          </p>
          <p className="quote-attr">— A LEARNING MANAGEMENT SYSTEM, BUILT FOR CAMPUS USE</p>
        </div>
        <p className="ledger-note">1,248 STUDENTS · 36 ACTIVE COURSES · 54 INSTRUCTORS</p>
      </div>

      <div className="login-main">
        <form className="login-card" onSubmit={handleSubmit}>
          <div className="brand-mobile">
            <div className="ring">M</div>
            <span>CINEC</span>
          </div>
          <h1>Welcome back</h1>
          <p className="sub">Sign in to continue learning &amp; teaching</p>

          <div className="role-toggle">
            <button
              type="button"
              className={role === 'student' ? 'active' : ''}
              onClick={() => setRole('student')}
            >
              Student
            </button>
            <button
              type="button"
              className={role === 'admin' ? 'active' : ''}
              onClick={() => setRole('admin')}
            >
              Admin
            </button>
          </div>

          <div className="field">
            <label>Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div className="field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button className="btn btn-primary btn-block" type="submit">
            Sign in as {role === 'admin' ? 'Admin' : 'Student'}
          </button>
          <p className="login-hint">DEMO MODE — ANY EMAIL / PASSWORD WORKS</p>
        </form>
      </div>
    </div>
  );
}
