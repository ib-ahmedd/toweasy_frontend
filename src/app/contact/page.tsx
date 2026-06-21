'use client';

import { useState } from 'react';

export default function Contact() {
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We&apos;re here to help 24/7, 365 days a year.</p>
        </div>
      </section>

      {/* General Contact Section */}
      <section className="section" style={{ padding: '80px 0', background: 'var(--white)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
            <div className="form-container" style={{ marginTop: '0' }}>
              <h3>Send us a Message</h3>
              {contactSubmitted ? (
                <div style={{
                  marginTop: '20px',
                  padding: '24px',
                  background: 'linear-gradient(135deg, #d4edda, #c3e6cb)',
                  borderRadius: '8px',
                  border: '1px solid #28a745',
                  textAlign: 'center',
                }}>
                  <p style={{ fontSize: '1.5rem' }}>✅</p>
                  <p style={{ fontWeight: 'bold', color: '#155724' }}>Message sent! We&apos;ll get back to you soon.</p>
                </div>
              ) : (
                <form style={{ marginTop: '20px' }} onSubmit={(e) => { e.preventDefault(); setContactSubmitted(true); }}>
                  <div className="form-group">
                    <label htmlFor="contact-name">Full Name</label>
                    <input id="contact-name" type="text" placeholder="John Doe" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address</label>
                    <input id="contact-email" type="email" placeholder="john@example.com" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid #ccc', minHeight: '150px', resize: 'vertical' }}
                      placeholder="How can we help?"
                      required
                    />
                  </div>
                  <button type="submit" className="btn" style={{ width: '100%' }}>Send Message</button>
                </form>
              )}
            </div>

            <div style={{ padding: '20px' }}>
              <h3>Quick Contact</h3>
              <div style={{ marginTop: '30px' }}>
                <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Emergency Towing:</p>
                <p style={{ fontSize: '1.5rem', color: 'var(--error-red)' }}>📞 1-800-TOW-EASY</p>
              </div>
              <div style={{ marginTop: '30px' }}>
                <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Email Support:</p>
                <p style={{ fontSize: '1.1rem' }}>📧 support@toweasy.com</p>
              </div>
              <div style={{ marginTop: '30px' }}>
                <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Office Address:</p>
                <p style={{ fontSize: '1.1rem' }}>📍 123 Recovery Lane<br />Roadside, TX 75001</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Report a Driver Section */}
      <section className="section" style={{ padding: '80px 0', background: '#f8f9fa' }}>
        <div className="container">
          <div style={{ maxWidth: '680px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <span style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg, #ff4d4d, #c0392b)',
                color: '#fff',
                borderRadius: '50px',
                padding: '6px 20px',
                fontSize: '0.85rem',
                fontWeight: '700',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}>
                ⚠️ Driver Conduct
              </span>
              <h2 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--secondary-black)', margin: '0 0 12px' }}>
                Report a Driver
              </h2>
              <p style={{ color: '#555', fontSize: '1.05rem', lineHeight: '1.6' }}>
                If you experienced unprofessional or unsafe conduct from one of our drivers,
                please let us know. We take every report seriously and will investigate promptly.
              </p>
            </div>

            <div className="form-container" style={{ marginTop: '0', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', borderTop: '4px solid #c0392b' }}>
              {reportSubmitted ? (
                <div style={{ padding: '32px', textAlign: 'center' }}>
                  <p style={{ fontSize: '3rem', marginBottom: '12px' }}>🚨</p>
                  <h3 style={{ color: '#c0392b', marginBottom: '8px' }}>Report Submitted</h3>
                  <p style={{ color: '#555', lineHeight: '1.6' }}>
                    Thank you for bringing this to our attention. Our team will review your report
                    within 24 hours and reach out if we need more information.
                  </p>
                  <button
                    onClick={() => setReportSubmitted(false)}
                    className="btn"
                    style={{ marginTop: '20px', background: '#555' }}
                  >
                    Submit Another Report
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setReportSubmitted(true); }}>
                  <h3 style={{ marginBottom: '4px' }}>🚨 Driver Incident Report</h3>
                  <p style={{ color: '#777', fontSize: '0.9rem', marginBottom: '24px' }}>
                    All fields marked with * are required. Your report is confidential.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                    <div className="form-group">
                      <label htmlFor="report-name">Your Full Name *</label>
                      <input id="report-name" type="text" placeholder="Jane Doe" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="report-email">Your Email Address *</label>
                      <input id="report-email" type="email" placeholder="jane@example.com" required />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                    <div className="form-group">
                      <label htmlFor="report-driver-id">Driver ID / Name *</label>
                      <input id="report-driver-id" type="text" placeholder="e.g. DRV-1042 or John S." required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="report-date">Date of Incident *</label>
                      <input id="report-date" type="date" required />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="report-type">Type of Incident *</label>
                    <select
                      id="report-type"
                      required
                      style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: '4px',
                        border: '1px solid #ccc',
                        fontSize: '1rem',
                        background: '#fff',
                        color: '#333',
                        appearance: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      <option value="">-- Select incident type --</option>
                      <option value="rude-behavior">Rude or Unprofessional Behavior</option>
                      <option value="unsafe-driving">Unsafe Driving</option>
                      <option value="vehicle-damage">Vehicle Damage During Tow</option>
                      <option value="overcharging">Overcharging / Billing Issue</option>
                      <option value="no-show">Driver No-Show</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="report-description">Describe the Incident *</label>
                    <textarea
                      id="report-description"
                      style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: '4px',
                        border: '1px solid #ccc',
                        minHeight: '160px',
                        resize: 'vertical',
                        fontSize: '1rem',
                        lineHeight: '1.5',
                      }}
                      placeholder="Please describe what happened in as much detail as possible..."
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="report-reference">Service / Request Reference # (optional)</label>
                    <input id="report-reference" type="text" placeholder="e.g. REQ-20260619-001" />
                  </div>

                  <button
                    type="submit"
                    className="btn"
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #c0392b, #e74c3c)',
                      marginTop: '8px',
                      letterSpacing: '0.5px',
                    }}
                  >
                    🚨 Submit Report
                  </button>
                </form>
              )}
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
