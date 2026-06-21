export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1>Reliable Towing. Anytime, Anywhere.</h1>
          <p>The fastest way to get a tow truck to your location with just a few clicks.</p>
          <div style={{ marginTop: '30px' }}>
            <a href="/request" className="btn">Request a Tow Now</a>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section" style={{ padding: '80px 0', background: 'var(--white)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '40px', textTransform: 'uppercase' }}>How It Works</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px' }}>
            <div className="step-card">
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}>📍</div>
              <h3>Share Location</h3>
              <p>One click allows us to find your exact location instantly using GPS.</p>
            </div>
            <div className="step-card">
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🚗</div>
              <h3>Select Vehicle</h3>
              <p>Tell us what you're driving so we send the right equipment for the job.</p>
            </div>
            <div className="step-card">
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🚚</div>
              <h3>Get Help</h3>
              <p>Track your driver's status in real-time as they head to your rescue.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ padding: '80px 0', background: 'var(--secondary-black)', color: 'var(--white)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', color: 'var(--primary-yellow)' }}>24/7 Roadside Assistance</h2>
          <p style={{ maxWidth: '800px', margin: '0 auto 40px', fontSize: '1.2rem' }}>
            Whether you're stuck on a highway or in your driveway, TowEasy is here to help you get back on track. 
            Our network of professional drivers is always ready to assist.
          </p>
          <a href="/request" className="btn">Get Help Now</a>
        </div>
      </section>

      <section id="contact" className="section" style={{ padding: '80px 0', background: 'var(--light-grey)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '40px' }}>Contact Us</h2>
          <p style={{ fontSize: '1.2rem' }}>Questions or concerns? We're available 24/7.</p>
          <div style={{ marginTop: '20px', fontWeight: 'bold', fontSize: '1.5rem' }}>
            📞 1-800-TOW-EASY
          </div>
          <p style={{ marginTop: '10px' }}>support@toweasy.com</p>
        </div>
      </section>

      <footer style={{ background: 'var(--secondary-black)', color: 'var(--white)', padding: '40px 0', textAlign: 'center' }}>
        <div className="container">
          <p>&copy; 2026 TowEasy Inc. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
