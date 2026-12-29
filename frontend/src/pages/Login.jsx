import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setMessage('This is a frontend demo. Account authentication will be connected during backend development.');
  }

  return (
    <section className="login-section">
      <div className="container login-layout">
        <div className="login-intro"><span className="eyebrow">WELCOME TO WAYWEAVE</span><h1>Your campus.<br /><span>Your way.</span></h1><p>Sign in to keep your campus journeys and accessibility information together.</p><div className="login-quote">“A more accessible journey begins with better information.”</div></div>
        <div className="login-card"><span className="eyebrow">YOUR ACCOUNT</span><h2>Log in to WayWeave</h2><p className="form-subtitle">Enter your details to continue.</p><form onSubmit={handleSubmit}><label htmlFor="email">Email address</label><input id="email" type="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required /><label htmlFor="password">Password</label><input id="password" type="password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required /><div className="form-options"><label className="remember-label"><input type="checkbox" /> Remember me</label><a href="mailto:support@wayweave.example">Need help?</a></div><button type="submit" className="button form-submit">Log in <span aria-hidden="true">→</span></button>{message && <p className="form-message" role="status">{message}</p>}</form><p className="signup-prompt">New to WayWeave? <Link to="/login">Create an account</Link></p><p className="demo-note">Demo interface only. Authentication is not connected yet.</p></div>
      </div>
    </section>
  );
}
