import React, { useState, useEffect, useRef } from 'react';
import { Search, ShieldCheck, Fuel, Gauge, Award, Star, ArrowRight, MessageSquare, Wrench } from 'lucide-react';
import { api } from '../utils/api';
import StatusTimeline from '../components/StatusTimeline';
import useGsap from '../hooks/useGsap';

const Home = ({ onChangeView, initialTrackingId = '' }) => {
  const [trackingId, setTrackingId] = useState(initialTrackingId);
  const [trackedBooking, setTrackedBooking] = useState(null);
  const [searchError, setSearchError] = useState('');
  const [searching, setSearching] = useState(false);
  const [services, setServices] = useState([]);

  // Refs for animation targets
  const heroRef = useRef(null);
  const badgesRef = useRef(null);
  const trackerRef = useRef(null);
  const servicesRef = useRef(null);
  const testimonialsRef = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await api.services.getAll();
        setServices(data);
      } catch (err) {
        console.error('Error loading services catalog:', err);
      }
    };
    fetchServices();
  }, []);

  // Proactively track if initialTrackingId is passed
  useEffect(() => {
    if (initialTrackingId) {
      handleTrackSearch(null, initialTrackingId);
    }
  }, [initialTrackingId]);

  // ───── GSAP Animations ─────
  const containerRef = useGsap(({ gsap, ScrollTrigger }) => {

    // ── HERO SECTION ──
    if (heroRef.current) {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Badge drops in
      const badge = heroRef.current.querySelector('.hero-badge');
      if (badge) {
        heroTl.fromTo(badge,
          { opacity: 0, y: -20, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }
        );
      }

      // Heading words stagger in
      const headingMain = heroRef.current.querySelector('.hero-heading-main');
      const headingGlow = heroRef.current.querySelector('.hero-heading-glow');
      if (headingMain) {
        heroTl.fromTo(headingMain,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.2'
        );
      }
      if (headingGlow) {
        heroTl.fromTo(headingGlow,
          { opacity: 0, y: 30, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8 },
          '-=0.5'
        );
      }

      // Description fades up
      const desc = heroRef.current.querySelector('.hero-desc');
      if (desc) {
        heroTl.fromTo(desc,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4'
        );
      }

      // CTA buttons stagger in
      const ctas = heroRef.current.querySelectorAll('.hero-cta');
      heroTl.fromTo(ctas,
        { opacity: 0, y: 20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(1.4)' },
        '-=0.3'
      );
    }

    // ── TRUST BADGES ──
    if (badgesRef.current) {
      const badges = badgesRef.current.querySelectorAll('.trust-badge');
      gsap.fromTo(badges,
        { opacity: 0, y: 50, scale: 0.9 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.7, stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: badgesRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Icon float animation
      const icons = badgesRef.current.querySelectorAll('.trust-icon');
      icons.forEach(icon => {
        gsap.to(icon, {
          y: -5,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      });
    }

    // ── LIVE TRACKER SECTION ──
    if (trackerRef.current) {
      gsap.fromTo(trackerRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0,
          duration: 0.9, ease: 'power3.out',
          scrollTrigger: {
            trigger: trackerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Search form elements
      const searchInput = trackerRef.current.querySelector('.tracker-input');
      const searchBtn = trackerRef.current.querySelector('.tracker-btn');
      if (searchInput && searchBtn) {
        gsap.fromTo(searchInput,
          { opacity: 0, x: -30 },
          {
            opacity: 1, x: 0,
            duration: 0.6, delay: 0.3,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: trackerRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none'
            }
          }
        );
        gsap.fromTo(searchBtn,
          { opacity: 0, x: 30 },
          {
            opacity: 1, x: 0,
            duration: 0.6, delay: 0.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: trackerRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none'
            }
          }
        );
      }
    }

    // ── SERVICES GRID ──
    if (servicesRef.current) {
      const cards = servicesRef.current.querySelectorAll('.service-card');
      gsap.fromTo(cards,
        { opacity: 0, y: 60, rotateX: 8 },
        {
          opacity: 1, y: 0, rotateX: 0,
          duration: 0.7, stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: servicesRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Section heading
      const svcHeading = servicesRef.current.querySelector('.section-heading');
      if (svcHeading) {
        gsap.fromTo(svcHeading,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0,
            duration: 0.6, ease: 'power2.out',
            scrollTrigger: {
              trigger: servicesRef.current,
              start: 'top 88%',
              toggleActions: 'play none none none'
            }
          }
        );
      }
    }

    // ── TESTIMONIALS ──
    if (testimonialsRef.current) {
      const heading = testimonialsRef.current.querySelector('.section-heading');
      if (heading) {
        gsap.fromTo(heading,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0,
            duration: 0.6, ease: 'power2.out',
            scrollTrigger: {
              trigger: testimonialsRef.current,
              start: 'top 88%',
              toggleActions: 'play none none none'
            }
          }
        );
      }

      const cards = testimonialsRef.current.querySelectorAll('.testimonial-card');
      gsap.fromTo(cards,
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.6, stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: testimonialsRef.current,
            start: 'top 82%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Star rating twinkle
      const stars = testimonialsRef.current.querySelectorAll('.star-icon');
      gsap.fromTo(stars,
        { opacity: 0, scale: 0, rotation: -30 },
        {
          opacity: 1, scale: 1, rotation: 0,
          duration: 0.3, stagger: 0.04,
          ease: 'back.out(3)',
          scrollTrigger: {
            trigger: testimonialsRef.current,
            start: 'top 78%',
            toggleActions: 'play none none none'
          }
        }
      );
    }

  }, [services]);

  // Animate search result when it appears
  useEffect(() => {
    if (trackedBooking && resultRef.current) {
      gsap.fromTo(resultRef.current,
        { opacity: 0, y: 30, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out' }
      );
    }
  }, [trackedBooking]);

  const handleTrackSearch = async (e, directId = null) => {
    if (e) e.preventDefault();
    const idToSearch = directId || trackingId;
    if (!idToSearch) return;

    setSearching(true);
    setSearchError('');
    setTrackedBooking(null);

    try {
      const booking = await api.bookings.track(idToSearch);
      setTrackedBooking(booking);
    } catch (err) {
      setSearchError(err.message || 'No active service matches this tracking code.');
    } finally {
      setSearching(false);
    }
  };

  return (
    <div ref={containerRef}>

      {/* ══════════════════════════════════════
          HERO — Full-screen, edge-to-edge
      ══════════════════════════════════════ */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '100vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center'
        }}
      >
        {/* Full-bleed background image */}
        <img
          src="/home_service_center.png"
          alt="Apex Autocare premium service bay"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            zIndex: 0
          }}
        />

        {/* Multi-layer overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(8,10,15,0.55) 0%, rgba(8,10,15,0.25) 40%, rgba(8,10,15,0.5) 70%, rgba(8,10,15,0.92) 100%)',
          zIndex: 1
        }} />

        {/* Centered hero content */}
        <div style={{
          position: 'relative',
          zIndex: 2,
          padding: '0 24px',
          maxWidth: '860px',
          width: '100%',
          margin: '0 auto'
        }}>
          <div className="hero-badge" style={{
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            color: '#f5a623',
            fontWeight: '700',
            marginBottom: '20px',
            padding: '5px 14px',
            border: '1px solid rgba(245,166,35,0.4)',
            borderRadius: '20px',
            backgroundColor: 'rgba(8,10,15,0.5)',
            backdropFilter: 'blur(8px)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <Award size={12} /> Next-Generation Automobile Care
          </div>

          <h1 style={{
            fontSize: 'clamp(22px, 3.2vw, 44px)',
            fontWeight: '900',
            lineHeight: '1.1',
            marginBottom: '16px',
            letterSpacing: '-0.5px'
          }}>
            <span
              className="hero-heading-main"
              style={{ color: '#f5f7fa', display: 'block', marginBottom: '8px' }}
            >
              Service Center Management
            </span>
            <span
              className="hero-heading-glow"
              style={{
                background: 'linear-gradient(135deg, #3a8fd1 0%, #f5f7fa 45%, #f5a623 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Run Your Entire Service Center From One Dashboard
            </span>
          </h1>

          <p className="hero-desc" style={{
            fontSize: '13px',
            color: 'rgba(245,247,250,0.75)',
            maxWidth: '560px',
            margin: '0 auto 30px auto',
            lineHeight: '1.65'
          }}>
            Experience elite workshop services with transparent pricing, certified high-performance technicians, and live digital tracking of your vehicle's repair stages.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              className="hero-cta btn-primary"
              onClick={() => onChangeView('book')}
              style={{ padding: '14px 34px', fontSize: '15px' }}
            >
              Book Diagnostics Service <ArrowRight size={16} />
            </button>
            <a
              href="#live-tracker"
              className="hero-cta btn-secondary"
              style={{
                padding: '14px 34px',
                fontSize: '15px',
                textDecoration: 'none',
                backgroundColor: 'rgba(8,10,15,0.4)',
                backdropFilter: 'blur(8px)'
              }}
            >
              Track Active Job Progress
            </a>
          </div>

          {/* Facility info badge */}
          <div style={{
            marginTop: '44px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor: 'rgba(8,10,15,0.58)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(245,166,35,0.22)',
            borderRadius: '10px',
            padding: '10px 20px'
          }}>
            <Wrench size={15} color="#f5a623" />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '12px', fontWeight: '700', color: '#f5f7fa' }}>State-of-the-Art Facility</div>
              <div style={{ fontSize: '10px', color: '#8e9bb0' }}>12 service bays · ASE Certified technicians</div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute',
          bottom: '28px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          color: 'rgba(245,247,250,0.4)',
          fontSize: '10px',
          letterSpacing: '1.5px',
          textTransform: 'uppercase'
        }}>
          <span>Scroll</span>
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none" style={{ animation: 'scrollBounce 1.8s ease-in-out infinite' }}>
            <path d="M8 4v12M3 13l5 5 5-5" stroke="rgba(245,247,250,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </section>

      {/* ══════════════════════════════════════
          All remaining sections — centered
      ══════════════════════════════════════ */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px 80px 24px' }}>

      {/* Trust Badges */}
      <section ref={badgesRef} style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '24px',
        marginBottom: '80px'
      }}>
        <div className="trust-badge glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span className="trust-icon"><ShieldCheck size={36} color="var(--accent-cyan)" /></span>
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '600' }}>Certified Warranty</h4>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>OEM specifications strictly kept</p>
          </div>
        </div>
        <div className="trust-badge glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span className="trust-icon"><Gauge size={36} color="var(--accent-purple)" /></span>
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '600' }}>High Performance</h4>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Dyno & digital diagnostics tuning</p>
          </div>
        </div>
        <div className="trust-badge glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span className="trust-icon"><Fuel size={36} color="var(--accent-cyan)" /></span>
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '600' }}>Eco Eco-tuning</h4>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Carbon reduction service tiers</p>
          </div>
        </div>
      </section>

      {/* Live Track Finder Section */}
      <section ref={trackerRef} id="live-tracker" style={{ marginBottom: '80px', scrollMarginTop: '120px' }}>
        <div className="glass-panel animate-pulse-cyan animate-pulse-purple" style={{
          padding: '40px',
          border: '1px solid rgba(112, 0, 255, 0.2)',
          background: 'radial-gradient(ellipse at top right, rgba(112, 0, 255, 0.05), transparent), var(--glass-bg)'
        }}>
          <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center', marginBottom: '32px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px' }} className="gradient-text-neon">
              Live Workshop Tracking
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Enter your 6-digit Booking ID (e.g., ASC-823901) to look up your car's progress live on our dashboard.
            </p>
          </div>

          <form onSubmit={(e) => handleTrackSearch(e)} style={{
            display: 'flex',
            maxWidth: '560px',
            margin: '0 auto 24px auto',
            gap: '12px'
          }}>
            <div className="tracker-input" style={{ position: 'relative', flex: '1' }}>
              <span style={{ position: 'absolute', left: '16px', top: '15px', color: 'var(--text-muted)' }}>
                <Search size={16} />
              </span>
              <input
                type="text"
                className="glass-input"
                placeholder="Enter Booking Code (ASC-XXXXXX)"
                style={{ paddingLeft: '44px' }}
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value.toUpperCase())}
                required
              />
            </div>
            <button
              type="submit"
              className="tracker-btn btn-primary"
              style={{ padding: '0 28px', height: '48px', flexShrink: 0 }}
              disabled={searching}
            >
              {searching ? 'Querying...' : 'Track Progress'}
            </button>
          </form>

          {searchError && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              color: 'var(--accent-orange)',
              fontSize: '13px',
              textAlign: 'center'
            }}>
              <span>{searchError}</span>
            </div>
          )}

          {/* Result Board */}
          {trackedBooking && (
            <div ref={resultRef} className="glass-panel" style={{
              marginTop: '32px',
              padding: '24px',
              backgroundColor: 'rgba(22, 28, 36, 0.3)',
              border: '1px solid rgba(255, 255, 255, 0.03)'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px',
                borderBottom: '1px solid var(--bg-tertiary)',
                paddingBottom: '16px',
                marginBottom: '24px'
              }}>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)' }}>
                    {trackedBooking.vehicle.year} {trackedBooking.vehicle.make} {trackedBooking.vehicle.model}
                  </h3>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                    License Plate: <strong style={{ color: 'var(--text-secondary)' }}>{trackedBooking.vehicle.licensePlate}</strong> | Owner: <strong>{trackedBooking.customerName}</strong>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{
                    fontSize: '11px',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    backgroundColor: 'rgba(0, 242, 254, 0.1)',
                    color: 'var(--accent-cyan)',
                    fontWeight: '700',
                    border: '1px solid rgba(0, 242, 254, 0.3)'
                  }}>
                    {trackedBooking.status.toUpperCase()}
                  </span>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                    Est. Cost: <strong style={{ color: 'var(--accent-cyan)', fontSize: '14px' }}>${trackedBooking.totalPrice}</strong>
                  </div>
                </div>
              </div>

              {/* Live Timeline Display */}
              <StatusTimeline
                currentStatus={trackedBooking.status}
                statusHistory={trackedBooking.statusHistory}
              />

              {/* Technician's comments block */}
              {trackedBooking.adminNotes && (
                <div style={{
                  marginTop: '24px',
                  padding: '16px',
                  backgroundColor: 'rgba(112,0,255,0.05)',
                  border: '1px solid rgba(112,0,255,0.2)',
                  borderRadius: '10px'
                }}>
                  <strong style={{ fontSize: '12px', color: 'var(--accent-purple)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                    Technician Remarks
                  </strong>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                    "{trackedBooking.adminNotes}"
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} style={{ marginBottom: '80px' }}>
        <div className="section-heading" style={{ textAlign: 'center', marginBottom: '44px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }} className="gradient-text-cyan">
            Seeded Maintenance Packages
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            Choose from our pre-defined precision service categories below. All work includes comprehensive digital diagnostic logs.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          {services.map(svc => {
            const categoryImageMap = {
              maintenance: '/svc_maintenance.png',
              diagnostics: '/svc_diagnostics.png',
              repairs: '/svc_repairs.png',
              detailing: '/svc_detailing.png',
              washing: '/svc_washing.png',
            };
            const img = categoryImageMap[svc.category?.toLowerCase()] || '/svc_maintenance.png';

            return (
              <div
                key={svc._id}
                className="service-card glass-panel glass-panel-hover"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  padding: 0
                }}
              >
                {/* Card Image Header */}
                <div style={{ position: 'relative', height: '160px', flexShrink: 0 }}>
                  <img
                    src={img}
                    alt={svc.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      display: 'block'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to bottom, rgba(8,10,15,0.1) 0%, rgba(8,10,15,0.65) 100%)'
                  }} />
                  {/* Category pill on image */}
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    fontSize: '10px',
                    padding: '3px 10px',
                    borderRadius: '20px',
                    backgroundColor: 'rgba(8,10,15,0.7)',
                    backdropFilter: 'blur(6px)',
                    color: '#f5a623',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    border: '1px solid rgba(245,166,35,0.3)'
                  }}>
                    {svc.category}
                  </div>
                  {/* Price on image */}
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '12px',
                    fontSize: '18px',
                    fontWeight: '800',
                    color: '#f5f7fa',
                    fontFamily: 'Space Grotesk',
                    textShadow: '0 2px 8px rgba(0,0,0,0.6)'
                  }}>
                    ${svc.price}
                  </div>
                </div>

                {/* Card Body */}
                <div style={{ padding: '20px 24px 20px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '6px', color: 'var(--text-primary)' }}>
                    {svc.name}
                  </h3>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.5', flex: 1 }}>
                    {svc.description}
                  </p>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid var(--bg-tertiary)',
                    paddingTop: '12px',
                    marginTop: '14px'
                  }}>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                      Est: {svc.duration}
                    </span>
                    <span
                      onClick={() => onChangeView('book')}
                      style={{
                        fontSize: '12px',
                        color: '#f5a623',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      Book package <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>


      {/* Customer Testimonials Section */}
      <section ref={testimonialsRef} style={{ marginBottom: '20px' }}>
        <div className="section-heading" style={{ textAlign: 'center', marginBottom: '44px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }} className="gradient-text-neon">
            What Elite Owners Say
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            Join thousands of satisfied premium car owners trusting our mechanical engineering team.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          <div className="testimonial-card glass-panel" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
              {[...Array(5)].map((_, i) => <Star key={i} className="star-icon" size={15} color="#ffd600" fill="#ffd600" />)}
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: '16px', lineHeight: '1.5' }}>
              "The live status tracking is revolutionary. I knew exactly when my Porsche GT3 was inspected, in progress, and ready for pickup. Zero stress, outstanding craftsmanship."
            </p>
            <div style={{ fontWeight: '600', fontSize: '13px' }}>Marcus V.</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Porsche 911 GT3 RS</div>
          </div>

          <div className="testimonial-card glass-panel" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
              {[...Array(5)].map((_, i) => <Star key={i} className="star-icon" size={15} color="#ffd600" fill="#ffd600" />)}
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: '16px', lineHeight: '1.5' }}>
              "Apex Autocare did an advanced engine tuning diagnosis on my Model S Plaid. Very professional staff and the glassmorphic dashboard tracking kept me informed instantly."
            </p>
            <div style={{ fontWeight: '600', fontSize: '13px' }}>Sophia R.</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Tesla Model S Plaid</div>
          </div>

          <div className="testimonial-card glass-panel" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
              {[...Array(5)].map((_, i) => <Star key={i} className="star-icon" size={15} color="#ffd600" fill="#ffd600" />)}
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: '16px', lineHeight: '1.5' }}>
              "Exceptional mechanical quality. Clean workshop, standard upfront prices, and direct alerts. I won't take my BMW M5 Competition anywhere else."
            </p>
            <div style={{ fontWeight: '600', fontSize: '13px' }}>James K.</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>BMW M5 Competition</div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section style={{
        marginBottom: '80px',
        padding: '40px 0',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '0',
          textAlign: 'center'
        }}>
          {[
            { value: '15,000+', label: 'Vehicles Serviced', color: '#f5a623' },
            { value: '4.9 / 5', label: 'Google Rating', color: '#3a8fd1' },
            { value: '98%',     label: 'Customer Satisfaction', color: '#f5a623' },
            { value: '24 hr',   label: 'Avg. Turnaround', color: '#3a8fd1' },
            { value: '100%',    label: 'OEM Warranty Kept', color: '#f5a623' },
          ].map((stat, i) => (
            <div key={i} style={{
              padding: '28px 16px',
              borderRight: i < 4 ? '1px solid rgba(255,255,255,0.05)' : 'none'
            }}>
              <div style={{
                fontSize: 'clamp(24px, 3vw, 36px)',
                fontWeight: '900',
                fontFamily: 'Space Grotesk',
                color: stat.color,
                marginBottom: '6px'
              }}>{stat.value}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{
            fontSize: '28px', fontWeight: '800', marginBottom: '10px',
            background: 'linear-gradient(135deg, #3a8fd1 0%, #f5f7fa 50%, #f5a623 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>How It Works</h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', maxWidth: '480px', margin: '0 auto' }}>
            From booking to pickup — fully digital, transparent, and hassle-free.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
          {[
            {
              step: '01',
              title: 'Select & Book',
              desc: 'Choose from our certified service packages. Fill in your vehicle details and preferred slot in under 2 minutes.',
              icon: '📋'
            },
            {
              step: '02',
              title: 'Drop Off Vehicle',
              desc: 'Bring your car to our facility. Our team performs a brief intake inspection and assigns your unique tracking ID.',
              icon: '🚗'
            },
            {
              step: '03',
              title: 'Live Progress Tracking',
              desc: `Monitor your vehicle's exact workshop stage in real-time using your ASC tracking code on our home dashboard.`,
              icon: '📡'
            },
            {
              step: '04',
              title: 'Pickup & Drive',
              desc: 'Receive an instant notification when your vehicle is ready. Pay transparently — no hidden charges, ever.',
              icon: '✅'
            },
          ].map((item, i) => (
            <div key={i} className="glass-panel" style={{ padding: '28px 24px', position: 'relative', overflow: 'hidden' }}>
              {/* Step number watermark */}
              <div style={{
                position: 'absolute', top: '-8px', right: '16px',
                fontSize: '72px', fontWeight: '900', fontFamily: 'Space Grotesk',
                color: 'rgba(245,166,35,0.06)', lineHeight: 1, userSelect: 'none'
              }}>{item.step}</div>
              <div style={{ fontSize: '28px', marginBottom: '14px' }}>{item.icon}</div>
              <div style={{
                fontSize: '10px', fontWeight: '700', letterSpacing: '1.5px',
                textTransform: 'uppercase', color: '#f5a623', marginBottom: '8px'
              }}>Step {item.step}</div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '10px', color: 'var(--text-primary)' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY CHOOSE APEX ── */}
      <section style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{
            fontSize: '28px', fontWeight: '800', marginBottom: '10px',
            background: 'linear-gradient(135deg, #3a8fd1 0%, #f5f7fa 50%, #f5a623 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>Why Choose Apex Autocare</h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            We're not just a garage — we're a precision engineering facility built for the modern vehicle owner.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {[
            { icon: '🔬', title: 'OBD-II Telemetry Diagnostics', desc: 'Professional-grade computerized scan tools that read every fault code, live sensor signal, and ECU parameter on all modern vehicles including EVs.' },
            { icon: '🛡️', title: '12-Month Parts Warranty', desc: 'Every replaced component comes with a minimum 12-month OEM warranty. We stand behind our craftsmanship unconditionally.' },
            { icon: '💬', title: 'Real-Time SMS & Email Alerts', desc: 'Automatic status updates fired straight to your phone and inbox at every stage — no calling the desk, no guessing.' },
            { icon: '💰', title: 'Fixed Transparent Pricing', desc: 'Price confirmed before any work starts. Our quote is our invoice — no hidden labour fees, no surprise parts markups.' },
            { icon: '⚡', title: 'EV & Hybrid Specialist Team', desc: 'Certified in high-voltage battery arrays, regenerative braking systems, and onboard charger diagnostics for all major EV platforms.' },
            { icon: '📊', title: 'Digital Service History Log', desc: 'Every job is logged in your customer profile with timestamps, technician notes, and part numbers — building a complete digital vehicle history.' },
          ].map((item, i) => (
            <div key={i} className="glass-panel glass-panel-hover" style={{ padding: '24px' }}>
              <div style={{ fontSize: '26px', marginBottom: '12px' }}>{item.icon}</div>
              <h3 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '8px', color: 'var(--text-primary)' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ marginBottom: '40px' }}>
        <div style={{
          borderRadius: '20px',
          overflow: 'hidden',
          position: 'relative',
          padding: '60px 40px',
          textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(58,143,209,0.12) 0%, rgba(13,17,23,0.9) 50%, rgba(245,166,35,0.12) 100%)',
          border: '1px solid rgba(245,166,35,0.15)',
          boxShadow: '0 0 60px rgba(245,166,35,0.05)'
        }}>
          {/* Subtle grid bg */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'radial-gradient(rgba(245,166,35,0.04) 1px, transparent 1px)',
            backgroundSize: '28px 28px', zIndex: 0
          }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              fontSize: '10px', fontWeight: '700', textTransform: 'uppercase',
              letterSpacing: '1.5px', color: '#f5a623',
              border: '1px solid rgba(245,166,35,0.3)', borderRadius: '20px',
              padding: '4px 12px', marginBottom: '20px',
              backgroundColor: 'rgba(245,166,35,0.06)'
            }}>
              <Wrench size={11} /> Book Your Appointment Today
            </div>
            <h2 style={{
              fontSize: 'clamp(22px, 3vw, 38px)', fontWeight: '900',
              marginBottom: '14px', color: '#f5f7fa', lineHeight: '1.2'
            }}>
              Your Vehicle Deserves<br />
              <span style={{
                background: 'linear-gradient(135deg, #3a8fd1, #f5a623)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
              }}>Precision-Grade Care</span>
            </h2>
            <p style={{
              fontSize: '13px', color: 'var(--text-secondary)',
              maxWidth: '480px', margin: '0 auto 32px auto', lineHeight: '1.6'
            }}>
              Join over 15,000 satisfied vehicle owners who trust Apex Autocare for certified servicing, diagnostics, and transparent tracking.
            </p>
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                className="btn-primary"
                onClick={() => onChangeView('book')}
                style={{ padding: '14px 36px', fontSize: '14px' }}
              >
                Schedule a Service <ArrowRight size={15} />
              </button>
              <button
                className="btn-secondary"
                onClick={() => onChangeView('contact')}
                style={{ padding: '14px 36px', fontSize: '14px' }}
              >
                Talk to an Advisor
              </button>
            </div>
          </div>
        </div>
      </section>

      </div> {/* end centered content */}
    </div>
  );
};

export default Home;
