import { Link } from 'react-router-dom';

const activities = [
  { symbol: '↗', title: 'Library to Main Block', detail: 'Accessible route · Today', status: 'Route viewed' },
  { symbol: '◎', title: 'Pathway near Cafeteria', detail: 'Obstacle report · Yesterday', status: 'Under review' },
  { symbol: '↗', title: 'Main Gate to Student Centre', detail: 'Step-free route · 2 days ago', status: 'Route viewed' }
];

export default function Dashboard() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-heading"><div><span className="eyebrow">YOUR WAYWEAVE SPACE</span><h1>Welcome to your dashboard.</h1><p>Keep track of your campus journeys and community reports.</p></div><Link to="/about" className="button">Explore campus <span aria-hidden="true">→</span></Link></div>
        <div className="dashboard-stats">
          <article className="stat-card"><span className="stat-icon">↗</span><span className="stat-label">ROUTES EXPLORED</span><strong>08</strong><small>Your recent journeys</small></article>
          <article className="stat-card"><span className="stat-icon">◎</span><span className="stat-label">REPORTS SUBMITTED</span><strong>02</strong><small>Community contributions</small></article>
          <article className="stat-card"><span className="stat-icon">⌖</span><span className="stat-label">SAVED LOCATIONS</span><strong>04</strong><small>Places you visit often</small></article>
        </div>
        <div className="dashboard-columns">
          <section className="panel activity-panel"><div className="panel-heading"><div><span className="eyebrow">YOUR ACTIVITY</span><h2>Recent activity</h2></div><span className="muted-label">DEMO CONTENT</span></div>{activities.map((item) => <div className="activity-row" key={item.title}><span className="activity-symbol">{item.symbol}</span><div className="activity-main"><strong>{item.title}</strong><span>{item.detail}</span></div><span className="activity-status">{item.status}</span></div>)}</section>
          <aside className="panel quick-panel"><span className="eyebrow">QUICK ACTIONS</span><h2>What would you like to do?</h2><Link to="/about" className="quick-action"><span>⌖</span><div><strong>Explore campus</strong><small>View campus information</small></div><b>→</b></Link><Link to="/about" className="quick-action"><span>◎</span><div><strong>Report an obstacle</strong><small>Help others plan their route</small></div><b>→</b></Link><Link to="/login" className="quick-action"><span>↗</span><div><strong>Manage your account</strong><small>View your profile settings</small></div><b>→</b></Link></aside>
        </div>
        <p className="demo-note">Note: This dashboard currently uses sample content for the Week 2 frontend skeleton. Live user data will be connected in a later development stage.</p>
      </div>
    </section>
  );
}
