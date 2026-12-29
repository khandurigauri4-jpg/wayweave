import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import Card from '../components/Card.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <section className="features-section section-space">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow">WHAT YOU CAN DO</span><h2>A campus experience<br />that works for more people.</h2></div>
            <p>WayWeave brings navigation and campus accessibility information together in one place.</p>
          </div>
          <div className="feature-grid">
            <Card icon="↗" number="01" title="Accessible navigation" description="Explore routes with accessibility preferences such as step-free and lower-obstacle pathways." linkText="Explore routes" />
            <Card icon="◎" number="02" title="Report an obstacle" description="Share a blocked path, damaged ramp or other issue so the campus community can stay informed." linkText="Help your campus" />
            <Card icon="⌖" number="03" title="Campus information" description="Understand campus locations and the infrastructure that can make each journey easier." linkText="Learn more" />
          </div>
        </div>
      </section>
      <section className="home-cta"><div className="container cta-inner"><div><span className="eyebrow">LET'S MAKE MOVEMENT EASIER</span><h2>Your campus journey<br />should work for you.</h2></div><Link to="/dashboard" className="button button-light">Visit dashboard <span aria-hidden="true">→</span></Link></div></section>
    </>
  );
}
