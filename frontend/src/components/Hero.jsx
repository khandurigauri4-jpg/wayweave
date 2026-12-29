import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero section-space">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot"></span> A more accessible campus starts here</span>
          <h1>Find your way.<br /><span>Without barriers.</span></h1>
          <p className="hero-description">
            Explore campus with routes that consider accessibility, not just distance.
            Find a suitable path and help others by reporting obstacles.
          </p>
          <div className="hero-actions">
            <Link to="/dashboard" className="button">Explore campus <span aria-hidden="true">→</span></Link>
            <Link to="/about" className="text-link">How WayWeave works <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="hero-note"><span className="note-icon">✓</span> Designed with different mobility needs in mind</div>
        </div>
        <div className="hero-visual" aria-label="Illustration placeholder showing a campus map and accessible route">
          <div className="visual-topline"><span>YOUR CAMPUS, CONNECTED</span><span className="live-pill">● ROUTE PREVIEW</span></div>
          <div className="map-preview">
            <div className="map-road road-one"></div><div className="map-road road-two"></div><div className="map-road road-three"></div>
            <div className="map-block block-a"><span>LIBRARY</span></div>
            <div className="map-block block-b"><span>STUDENT<br />CENTRE</span></div>
            <div className="map-block block-c"><span>ACADEMIC<br />BLOCK</span></div>
            <div className="map-block block-d"><span>CAFETERIA</span></div>
            <div className="route-line"></div>
            <span className="map-pin pin-start">A</span><span className="map-pin pin-end">B</span>
            <span className="map-label label-start">Your location</span><span className="map-label label-end">Destination</span>
          </div>
          <div className="route-preview-footer"><div><span className="route-caption">SUGGESTED ROUTE</span><strong>Accessible pathway</strong></div><div className="route-time"><strong>6 min</strong><span>estimated walk</span></div></div>
        </div>
      </div>
    </section>
  );
}
