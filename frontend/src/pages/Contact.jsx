import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Clock, ArrowRight, HelpCircle, Check, Send } from 'lucide-react';
import { gsap } from '../hooks/useGsap';

const FAQS = [
  {
    q: 'Do you work on electric vehicles (EVs)?',
    a: 'Yes! Our engineering team is fully certified in high-voltage battery arrays, cooling diagnostics, and electronic control modules for Tesla, Rivian, Porsche, and other major EV manufacturers.'
  },
  {
    q: 'What is the difference between normal servicing and diagnostics?',
    a: 'Periodic servicing includes regular oil/filter checks, fluid replacements, and safety calibrations. Diagnostics is a specialized scan that utilizes computerized telemetry tools to identify specific fault codes, check dashboard lights, and test specific logic signals.'
  },
  {
    q: 'Can I track my vehicle\'s repair stages live?',
    a: 'Absolutely! Every booking is assigned a unique tracking code (ASC-XXXXXX). Simply enter this code on our homepage to see the real-time stage of your car (e.g. pending, in progress, testing, ready) directly from our technicians.'
  },
  {
    q: 'How long does a premium ceramic paint detailing take?',
    a: 'Our Supreme Detailing & Ceramic Guard is a highly intensive service requiring clay-bar cleaning, mechanical multi-stage paint correction, and strict curing time for the ceramic sealant. It generally takes 4 to 5 hours.'
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      // Fade elements up
      gsap.fromTo('.contact-fade',
        { opacity: 0, y: 35 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  return (
    <div ref={containerRef} style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px 80px 24px' }}>
      
      {/* Full-width Contact Hero Banner */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '340px',
        borderRadius: '0 0 24px 24px',
        overflow: 'hidden',
        marginBottom: '50px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.6)'
      }}>
        <img
          src="/contact_support.png"
          alt="Apex Autocare customer support team"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
            display: 'block'
          }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(8,10,15,0.35) 0%, rgba(8,10,15,0.8) 100%)'
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 24px'
        }}>
          <h1
            className="contact-fade"
            style={{
              fontSize: 'clamp(28px, 4vw, 46px)',
              fontWeight: '900',
              marginBottom: '12px',
              background: 'linear-gradient(135deg, #3a8fd1 0%, #f5f7fa 50%, #f5a623 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            Contact Support &amp; Location
          </h1>
          <p className="contact-fade" style={{ color: 'rgba(245,247,250,0.8)', maxWidth: '560px', fontSize: '14px', lineHeight: '1.6' }}>
            Have general inquiries, fleet operations requests, or need support with your live tracking order? Connect with our desk directly below.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '36px', marginBottom: '60px' }}>
        
        {/* Contact Info and Telemetry Map */}
        <div className="contact-fade" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Info Panel */}
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', borderBottom: '1px solid var(--bg-tertiary)', paddingBottom: '10px' }}>
              Apex Autocare Jamshedpur
            </h3>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '13px' }}>
              <MapPin size={18} color="var(--accent-cyan)" style={{ marginTop: '2px', flexShrink: 0 }} />
              <div>
                <p style={{ fontWeight: '600' }}>Apex Autocare Center</p>
                <p style={{ color: 'var(--text-secondary)' }}>Plot No. 45, Main Road, Bistupur, Jamshedpur, Jharkhand 831001</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px' }}>
              <Phone size={18} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
              <div>
                <p style={{ color: 'var(--text-secondary)' }}>+91 657 223 4567 (Support Line)</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px' }}>
              <Mail size={18} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
              <div>
                <p style={{ color: 'var(--text-secondary)' }}>jamshedpur@apexautocare.com</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '13px' }}>
              <Clock size={18} color="var(--accent-cyan)" style={{ marginTop: '2px', flexShrink: 0 }} />
              <div>
                <p style={{ fontWeight: '600' }}>Workshop Hours</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>Mon - Sat: 9:00 AM - 7:00 PM</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>Sun: Closed</p>
              </div>
            </div>
          </div>

          {/* Interactive Google Map of Jamshedpur */}
          <div className="glass-panel" style={{
            padding: '12px',
            height: '280px',
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid rgba(245, 166, 35, 0.15)',
            background: 'var(--glass-bg)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}>
            <iframe 
              title="Jamshedpur Workshop Map"
              src="https://maps.google.com/maps?q=Bistupur,%20Jamshedpur&t=&z=14&ie=UTF8&iwloc=&output=embed"
              style={{
                width: '100%',
                height: '210px',
                border: 'none',
                borderRadius: '8px',
                filter: 'invert(90%) hue-rotate(180deg) grayscale(30%) contrast(90%)' // Dark map styling to match theme
              }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
            
            {/* GPS reading overlay */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: 'Space Grotesk',
              fontSize: '10px',
              color: 'var(--text-muted)',
              padding: '0 4px'
            }}>
              <div>SYS GPS: 22.8046° N, 86.2029° E</div>
              <div style={{ color: '#f5a623', fontWeight: '700' }}>ONLINE STATUS: ACTIVE</div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-fade">
          <div className="glass-panel" style={{ padding: '30px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '16px' }} className="gradient-text-cyan">
              Send Support Message
            </h3>

            {submitted ? (
              <div style={{
                textAlign: 'center',
                padding: '30px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(0, 230, 118, 0.1)',
                  border: '1px solid var(--accent-green)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-green)'
                }}>
                  <Check size={20} />
                </div>
                <h4 style={{ fontSize: '14px', fontWeight: '700' }}>Transmission Confirmed!</h4>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  Your support inquiry has been transmitted successfully. A service advisor will respond to your email within 12 hours.
                </p>
                <button onClick={() => setSubmitted(false)} className="btn-secondary" style={{ marginTop: '10px', padding: '6px 14px', borderRadius: '6px', fontSize: '11px' }}>
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label className="glass-label" style={{ fontSize: '10px' }}>Full Name</label>
                  <input
                    type="text"
                    required
                    className="glass-input"
                    placeholder="Enter name"
                    style={{ padding: '10px' }}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="glass-label" style={{ fontSize: '10px' }}>Email Address</label>
                  <input
                    type="email"
                    required
                    className="glass-input"
                    placeholder="Enter email"
                    style={{ padding: '10px' }}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="glass-label" style={{ fontSize: '10px' }}>Subject</label>
                  <input
                    type="text"
                    required
                    className="glass-input"
                    placeholder="e.g. Warranty Inquiry"
                    style={{ padding: '10px' }}
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>
                <div>
                  <label className="glass-label" style={{ fontSize: '10px' }}>Message Body</label>
                  <textarea
                    required
                    className="glass-input"
                    rows={4}
                    placeholder="Describe details of your question here..."
                    style={{ padding: '10px', minHeight: '100px', resize: 'vertical' }}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    padding: '12px 24px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                  disabled={loading}
                >
                  {loading ? 'Transmitting...' : (
                    <>
                      <span>Transmit Message</span>
                      <Send size={12} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* Accordion FAQ section */}
      <section className="contact-fade" style={{ borderTop: '1px solid var(--bg-tertiary)', paddingTop: '40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '800' }} className="gradient-text-neon">
            Common Inquiries (FAQs)
          </h2>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Got questions? We have answers. If you don't find what you need, use the form above.
          </p>
        </div>

        <div style={{ maxWidth: '780px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {FAQS.map((faq, idx) => {
            const isActive = activeFaq === idx;
            return (
              <div
                key={idx}
                className="glass-panel"
                style={{
                  border: isActive ? '1px solid var(--accent-cyan)' : '1px solid rgba(255, 255, 255, 0.05)',
                  backgroundColor: isActive ? 'rgba(22, 28, 36, 0.3)' : 'var(--glass-bg)',
                  transition: 'var(--transition-smooth)'
                }}
              >
                {/* Accordion Header */}
                <div
                  onClick={() => setActiveFaq(isActive ? null : idx)}
                  style={{
                    padding: '16px 20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <HelpCircle size={15} color="var(--accent-cyan)" />
                    <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)' }}>{faq.q}</span>
                  </div>
                  <span style={{
                    fontSize: '14px',
                    fontWeight: '700',
                    color: 'var(--text-muted)',
                    transform: isActive ? 'rotate(90deg)' : 'rotate(0deg)',
                    transition: 'transform 0.25s ease'
                  }}>
                    <ArrowRight size={14} />
                  </span>
                </div>

                {/* Accordion Body */}
                {isActive && (
                  <div style={{
                    padding: '0 20px 20px 45px',
                    fontSize: '12px',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.6',
                    animation: 'fadeIn 0.25s ease'
                  }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};

export default Contact;
