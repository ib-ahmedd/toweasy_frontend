export default function HowItWorks() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1>How TowEasy Works</h1>
          <p>Simple steps to get you back on the road.</p>
        </div>
      </section>

      <section className="section" style={{ padding: '80px 0', background: 'var(--white)' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '60px' }}>
              <h2 style={{ color: 'var(--primary-yellow)', background: 'var(--secondary-black)', display: 'inline-block', padding: '10px 20px', marginBottom: '20px' }}>01. Request</h2>
              <p style={{ fontSize: '1.2rem' }}>Visit our request page and allow location access. Select your vehicle type and submit your request. Our system immediately identifies the closest available tow truck.</p>
            </div>
            
            <div style={{ marginBottom: '60px' }}>
              <h2 style={{ color: 'var(--primary-yellow)', background: 'var(--secondary-black)', display: 'inline-block', padding: '10px 20px', marginBottom: '20px' }}>02. Match</h2>
              <p style={{ fontSize: '1.2rem' }}>A professional driver receives your request along with your exact GPS coordinates. You'll see an instant update when your request is accepted.</p>
            </div>

            <div style={{ marginBottom: '60px' }}>
              <h2 style={{ color: 'var(--primary-yellow)', background: 'var(--secondary-black)', display: 'inline-block', padding: '10px 20px', marginBottom: '20px' }}>03. Recovery</h2>
              <p style={{ fontSize: '1.2rem' }}>The driver arrives at your location. All our partners are vetted professionals equipped to handle your vehicle with care. Once the tow is complete, the status updates in your app.</p>
            </div>
          </div>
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
