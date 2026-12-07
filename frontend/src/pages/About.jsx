import React, { useEffect, useRef } from 'react';
import { Award, ShieldCheck, Zap, Heart, CheckCircle2 } from 'lucide-react';
import { gsap } from '../hooks/useGsap';

const About = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      // Cascade animate text blocks
      gsap.fromTo('.about-fade-up',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out' }
      );

      // Stagger stats cards
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.about-stat-card');
        gsap.fromTo(cards,
          { opacity: 0, scale: 0.93, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.1, delay: 0.4, ease: 'power3.out' }
        );
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px 80px 24px' }}>

      {/* Full-width About Hero Banner */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '420px',
        borderRadius: '0 0 24px 24px',
        overflow: 'hidden',
        marginBottom: '60px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.6)'
      }}>
        <img
          src="/about_service_center.png"
          alt="Apex Autocare premium service center facility"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block'
          }}
        />
        {/* Dark overlay for text contrast */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(8,10,15,0.3) 0%, rgba(8,10,15,0.75) 100%)'
        }} />
        {/* Hero text centered on image */}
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
          <div className="about-fade-up" style={{
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            color: '#f5a623',
            fontWeight: '700',
            marginBottom: '16px',
            padding: '4px 14px',
            border: '1px solid rgba(245,166,35,0.4)',
            borderRadius: '20px',
            backgroundColor: 'rgba(245,166,35,0.08)',
            display: 'inline-block'
          }}>
            Apex Autocare Heritage
          </div>
          <h1
            className="about-fade-up"
            style={{
              fontSize: 'clamp(28px, 4.5vw, 52px)',
              fontWeight: '900',
              lineHeight: '1.2',
              marginBottom: '16px',
              background: 'linear-gradient(135deg, #3a8fd1 0%, #f5f7fa 50%, #f5a623 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            State-Of-The-Art Garage Engineering
          </h1>
          <p className="about-fade-up" style={{ color: 'rgba(245,247,250,0.8)', maxWidth: '680px', fontSize: '15px', lineHeight: '1.6' }}>
            Established in 2018, Apex Autocare was founded on a simple premise: bringing aerospace-grade precision and digital transparency to automotive servicing.
          </p>
        </div>
      </div>

      {/* Facilities detail grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', marginBottom: '60px' }}>
        <div className="glass-panel about-fade-up" style={{ padding: '30px', borderLeft: '3px solid var(--accent-cyan)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <Zap size={22} color="var(--accent-cyan)" />
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Diagnostic Telemetry</h3>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '14px' }}>
            Our workshop is fitted with professional OBD-II system analysis consoles and advanced digital dyno-tuning setups to evaluate engine performance, timing logs, and ECU maps directly under load.
          </p>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
              <CheckCircle2 size={13} color="var(--accent-cyan)" /> OEM ECU Calibration & Remapping
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
              <CheckCircle2 size={13} color="var(--accent-cyan)" /> Live Sensor Logic Signal Tracing
            </li>
          </ul>
        </div>

        <div className="glass-panel about-fade-up" style={{ padding: '30px', borderLeft: '3px solid var(--accent-purple)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <Award size={22} color="var(--accent-purple)" />
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Elite Credentials</h3>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '14px' }}>
            Every technician wearing the Apex Autocare crest holds an ASE (Automotive Service Excellence) Master certification. We undergo continuous certification training on hybrid, electric, and performance fuel injectors.
          </p>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
              <CheckCircle2 size={13} color="var(--accent-purple)" /> 100% ASE Certified Mechanical Engineers
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
              <CheckCircle2 size={13} color="var(--accent-purple)" /> Specialized Training for German & Italian Supercars
            </li>
          </ul>
        </div>
      </div>

      {/* Stats Counters */}
      <div ref={cardsRef} style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginBottom: '60px'
      }}>
        <div className="about-stat-card glass-panel" style={{ padding: '20px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--accent-cyan)', fontFamily: 'Space Grotesk' }}>15,000+</h2>
          <p style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '4px' }}>Vehicles Serviced</p>
        </div>
        <div className="about-stat-card glass-panel" style={{ padding: '20px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--accent-purple)', fontFamily: 'Space Grotesk' }}>4.9 / 5</h2>
          <p style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '4px' }}>Google Rating</p>
        </div>
        <div className="about-stat-card glass-panel" style={{ padding: '20px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--accent-cyan)', fontFamily: 'Space Grotesk' }}>100%</h2>
          <p style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '4px' }}>Warranty Kept</p>
        </div>
        <div className="about-stat-card glass-panel" style={{ padding: '20px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--accent-purple)', fontFamily: 'Space Grotesk' }}>15+</h2>
          <p style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '4px' }}>Master Mechanics</p>
        </div>
      </div>

      {/* Team profiles */}
      <section style={{ borderTop: '1px solid var(--bg-tertiary)', paddingTop: '40px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '24px', textAlign: 'center', background: 'linear-gradient(135deg, #3a8fd1 0%, #f5f7fa 50%, #f5a623 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
          Workshop Master Engineers
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
            <div style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-tertiary)',
              border: '2px solid var(--accent-cyan)',
              margin: '0 auto 16px auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '800',
              fontSize: '22px',
              color: 'var(--accent-cyan)'
            }}>
              DH
            </div>
            <h4 style={{ fontSize: '14px', fontWeight: '700' }}>David H.</h4>
            <p style={{ fontSize: '11px', color: 'var(--accent-cyan)', textTransform: 'uppercase', margin: '4px 0 10px 0', letterSpacing: '0.5px' }}>Chief Diagnostic Engineer</p>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              Specializes in computerized logic diagnosis, sensor telemetry mapping, and high-performance ECU configurations. 12+ years experience.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
            <div style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-tertiary)',
              border: '2px solid var(--accent-purple)',
              margin: '0 auto 16px auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '800',
              fontSize: '22px',
              color: 'var(--accent-purple)'
            }}>
              SR
            </div>
            <h4 style={{ fontSize: '14px', fontWeight: '700' }}>Sarah R.</h4>
            <p style={{ fontSize: '11px', color: 'var(--accent-purple)', textTransform: 'uppercase', margin: '4px 0 10px 0', letterSpacing: '0.5px' }}>Master Drivetrain Specialist</p>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              Expert in mechanical gearbox rebuilds, multi-clutch tuning, hydraulic suspension calibrations, and heavy mechanical restorations.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
            <div style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-tertiary)',
              border: '2px solid var(--accent-cyan)',
              margin: '0 auto 16px auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '800',
              fontSize: '22px',
              color: 'var(--accent-cyan)'
            }}>
              MC
            </div>
            <h4 style={{ fontSize: '14px', fontWeight: '700' }}>Marcus C.</h4>
            <p style={{ fontSize: '11px', color: 'var(--accent-cyan)', textTransform: 'uppercase', margin: '4px 0 10px 0', letterSpacing: '0.5px' }}>Detailing & Polish Craftsman</p>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              A visual perfectionist with certified clay-bar reconditioning, multi-stage paint corrections, and professional hydrophobic ceramic coatings.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
