import Card from '../components/Card.jsx';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="about-hero"><span className="eyebrow">CAMPUS INFORMATION</span><h1>Know the space.<br /><span>Choose your way.</span></h1><p>WayWeave aims to make campus spaces easier to understand by bringing important location and accessibility information together.</p><Link to="/dashboard" className="button">Go to dashboard <span aria-hidden="true">→</span></Link></div>
        <div className="campus-overview"><div className="campus-map-placeholder"><div className="map-placeholder-top"><strong>Campus overview</strong><span>MAP PREVIEW</span></div><div className="overview-grid"><span className="overview-building ob-one">LIBRARY</span><span className="overview-building ob-two">MAIN BLOCK</span><span className="overview-building ob-three">CAFETERIA</span><span className="overview-building ob-four">STUDENT CENTRE</span><span className="overview-path"></span><span className="overview-pin">⌖</span></div><small>Illustrative campus map placeholder</small></div><div className="campus-copy"><span className="eyebrow">BUILT AROUND ACCESSIBILITY</span><h2>More than the shortest path.</h2><p>A route can be short and still be difficult to use. WayWeave is designed to consider details such as stairs, ramps, elevators and reported obstructions when helping people move around campus.</p><ul className="check-list"><li>Accessibility-aware route preferences</li><li>Campus locations and pathway information</li><li>Community reports about infrastructure issues</li><li>Verified updates to help people avoid obstacles</li></ul></div></div>
        <div className="section-heading about-heading"><div><span className="eyebrow">THE WAYWEAVE APPROACH</span><h2>Three parts of a more<br />informed campus.</h2></div></div>
        <div className="feature-grid"><Card icon="↗" number="01" title="Discover" description="Find campus places and understand the routes that connect them." /><Card icon="◎" number="02" title="Contribute" description="Report possible obstacles and share useful information with the community." /><Card icon="✓" number="03" title="Improve" description="Verified reports can help campus teams identify and address accessibility issues." /></div>
      </div>
    </section>
  );
}
