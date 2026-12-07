import React from 'react';
import { Wrench, Mail, Phone, MapPin, Globe, Share2, Code2, Users } from 'lucide-react';

const Footer = ({ onChangeView }) => {
  return (
    <footer className="glass-panel" style={{
      marginTop: '60px',
      borderRadius: '16px 16px 0 0',
      borderBottom: 'none',
      borderLeft: 'none',
      borderRight: 'none',
      backgroundColor: 'rgba(8, 10, 15, 0.9)',
      padding: '48px 24px 24px 24px',
      borderTop: '1px solid rgba(0, 242, 254, 0.15)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '40px',
        marginBottom: '40px'
      }}>
        {/* Brand Information */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div 
            onClick={() => onChangeView('home')} 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer'
            }}
          >
            <div style={{
              background: 'linear-gradient(135deg, #00f2fe 0%, #7000ff 100%)',
              padding: '6px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 10px rgba(0, 242, 254, 0.3)'
            }}>
              <Wrench size={16} color="#080a0f" strokeWidth={2.5} />
            </div>
            <span className="gradient-text-neon" style={{
              fontFamily: 'Space Grotesk',
              fontWeight: '700',
              fontSize: '18px',
              letterSpacing: '1px'
            }}>
              APEX AUTOCARE
            </span>
          </div>
          
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Next-generation garage and workshop diagnostics. Experience elite servicing, mechanical calibrations, and live digital stage tracking for your premium vehicle.
          </p>

          <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" title="Twitter / X" style={{ color: 'var(--text-muted)', transition: 'var(--transition-smooth)' }}>
              <Share2 size={16} />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" title="GitHub" style={{ color: 'var(--text-muted)', transition: 'var(--transition-smooth)' }}>
              <Code2 size={16} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" title="LinkedIn" style={{ color: 'var(--text-muted)', transition: 'var(--transition-smooth)' }}>
              <Users size={16} />
            </a>
          </div>
        </div>

        {/* Quick Navigation Links */}
        <div>
          <h4 style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '16px', letterSpacing: '0.5px' }}>
            Quick Links
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12.5px' }}>
            <li>
              <span onClick={() => onChangeView('home')} style={{ cursor: 'pointer', color: 'var(--text-secondary)', transition: 'var(--transition-smooth)' }}>
                Home Tracker
              </span>
            </li>
            <li>
              <span onClick={() => onChangeView('services')} style={{ cursor: 'pointer', color: 'var(--text-secondary)', transition: 'var(--transition-smooth)' }}>
                Precision Services
              </span>
            </li>
            <li>
              <span onClick={() => onChangeView('book')} style={{ cursor: 'pointer', color: 'var(--text-secondary)', transition: 'var(--transition-smooth)' }}>
                Schedule Service
              </span>
            </li>
            <li>
              <span onClick={() => onChangeView('about')} style={{ cursor: 'pointer', color: 'var(--text-secondary)', transition: 'var(--transition-smooth)' }}>
                Our Heritage
              </span>
            </li>
            <li>
              <span onClick={() => onChangeView('contact')} style={{ cursor: 'pointer', color: 'var(--text-secondary)', transition: 'var(--transition-smooth)' }}>
                Contact Desk
              </span>
            </li>
          </ul>
        </div>

        {/* Operations & Hours */}
        <div>
          <h4 style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '16px', letterSpacing: '0.5px' }}>
            Workshop Hours
          </h4>
          <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Monday - Friday:</span>
              <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>8:00 AM - 6:00 PM</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Saturday:</span>
              <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>9:00 AM - 4:00 PM</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Sunday:</span>
              <span style={{ color: 'var(--accent-orange)' }}>Closed</span>
            </div>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '8px', fontStyle: 'italic' }}>
              *Emergency towing services available 24/7.
            </p>
          </div>
        </div>

        {/* Contact Summary */}
        <div>
          <h4 style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '16px', letterSpacing: '0.5px' }}>
            Workshop Location
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '12.5px', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <MapPin size={16} color="var(--accent-cyan)" style={{ marginTop: '2px', flexShrink: 0 }} />
              <span>882 Cybernetic Boulevard, Suite 10, Silicon Valley, CA 94025</span>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <Phone size={16} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
              <span>+1 (555) 0199-289</span>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <Mail size={16} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
              <span>support@apexautocare.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Line */}
      <div style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        paddingTop: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        fontSize: '11.5px',
        color: 'var(--text-muted)'
      }}>
        <span>© {new Date().getFullYear()} Apex Autocare. All Rights Reserved.</span>
        <div style={{ display: 'flex', gap: '16px' }}>
          <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
          <span style={{ cursor: 'pointer' }}>Terms of Service</span>
          <span style={{ cursor: 'pointer' }}>Warranty Guidelines</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
