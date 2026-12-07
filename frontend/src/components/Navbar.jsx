import React, { useRef, useEffect } from 'react';
import { Wrench, User, LogOut, ShieldAlert, Calendar, Info, Phone, LayoutDashboard } from 'lucide-react';
import { gsap, ScrollTrigger } from '../hooks/useGsap';

const Navbar = ({ user, onLogout, onOpenAuth, onChangeView, currentView }) => {
  const headerRef = useRef(null);
  const logoRef = useRef(null);
  const navLinksRef = useRef(null);
  const actionsRef = useRef(null);

  useEffect(() => {
    if (!headerRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(logoRef.current,
        { opacity: 0, x: -30, scale: 0.8 },
        { opacity: 1, x: 0, scale: 1, duration: 0.7, ease: 'back.out(1.7)' }
      );
      if (navLinksRef.current) {
        const links = navLinksRef.current.querySelectorAll('.nav-link-item');
        tl.fromTo(links,
          { opacity: 0, y: -15 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.07 },
          '-=0.4'
        );
      }
      tl.fromTo(actionsRef.current,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.5 },
        '-=0.3'
      );

      ScrollTrigger.create({
        start: 'top -60',
        onUpdate: (self) => {
          const scrolled = self.scroll() > 60;
          gsap.to(headerRef.current, {
            boxShadow: scrolled ? '0 4px 30px rgba(0, 242, 254, 0.08)' : '0 8px 32px 0 rgba(0,0,0,0.5)',
            borderColor: scrolled ? 'rgba(0, 242, 254, 0.12)' : 'rgba(255,255,255,0.05)',
            duration: 0.3,
            ease: 'power2.out'
          });
        }
      });
    }, headerRef);
    return () => ctx.revert();
  }, [user]);

  const navLinkStyle = (view) => ({
    cursor: 'pointer',
    position: 'relative',
    color: currentView === view ? 'var(--accent-cyan)' : 'var(--text-secondary)',
    fontWeight: currentView === view ? '600' : '500',
    fontSize: '13px',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    padding: '4px 0',
    transition: 'color 0.2s',
    whiteSpace: 'nowrap',
  });

  return (
    <header ref={headerRef} className="glass-panel" style={{
      position: 'sticky',
      top: '0',
      zIndex: '100',
      borderRadius: '0 0 16px 16px',
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
      backgroundColor: 'rgba(8, 10, 15, 0.92)',
      backdropFilter: 'blur(20px)',
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '13px 28px',
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
      }}>

        {/* Brand Logo */}
        <div
          ref={logoRef}
          onClick={() => onChangeView('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '9px',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <div style={{
            background: 'linear-gradient(135deg, #00f2fe 0%, #7000ff 100%)',
            padding: '7px',
            borderRadius: '9px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 14px rgba(0, 242, 254, 0.3)',
          }}>
            <Wrench size={16} color="#080a0f" strokeWidth={2.5} />
          </div>
          <span className="gradient-text-neon" style={{
            fontFamily: 'Space Grotesk',
            fontWeight: '700',
            fontSize: '17px',
            letterSpacing: '1.5px',
          }}>
            APEX AUTOCARE
          </span>
        </div>

        {/* Nav Links — centered */}
        <nav ref={navLinksRef} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '18px',
          flex: 1,
          justifyContent: 'center',
          flexWrap: 'nowrap',
          overflow: 'hidden',
        }}>
          <span className="nav-link-item" onClick={() => onChangeView('home')} style={navLinkStyle('home')}>
            Home
            {currentView === 'home' && (
              <span style={{ position: 'absolute', bottom: '-2px', left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg,#00f2fe,#7000ff)', borderRadius: '2px' }} />
            )}
          </span>

          <span className="nav-link-item" onClick={() => onChangeView('services')} style={navLinkStyle('services')}>
            <Wrench size={12} /> Services
            {currentView === 'services' && (
              <span style={{ position: 'absolute', bottom: '-2px', left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg,#00f2fe,#7000ff)', borderRadius: '2px' }} />
            )}
          </span>

          <span className="nav-link-item" onClick={() => onChangeView('book')} style={navLinkStyle('book')}>
            <Calendar size={12} /> Schedule
            {currentView === 'book' && (
              <span style={{ position: 'absolute', bottom: '-2px', left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg,#00f2fe,#7000ff)', borderRadius: '2px' }} />
            )}
          </span>

          <span className="nav-link-item" onClick={() => onChangeView('about')} style={navLinkStyle('about')}>
            <Info size={12} /> About
            {currentView === 'about' && (
              <span style={{ position: 'absolute', bottom: '-2px', left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg,#00f2fe,#7000ff)', borderRadius: '2px' }} />
            )}
          </span>

          <span className="nav-link-item" onClick={() => onChangeView('contact')} style={navLinkStyle('contact')}>
            <Phone size={12} /> Contact
            {currentView === 'contact' && (
              <span style={{ position: 'absolute', bottom: '-2px', left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg,#00f2fe,#7000ff)', borderRadius: '2px' }} />
            )}
          </span>

          {/* Dashboard — only for non-admin logged-in users */}
          {user && user.role !== 'admin' && (
            <span className="nav-link-item" onClick={() => onChangeView('customer')} style={navLinkStyle('customer')}>
              <LayoutDashboard size={12} /> Dashboard
              {currentView === 'customer' && (
                <span style={{ position: 'absolute', bottom: '-2px', left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg,#00f2fe,#7000ff)', borderRadius: '2px' }} />
              )}
            </span>
          )}

          {/* Admin Panel — only for admin */}
          {user && user.role === 'admin' && (
            <span
              className="nav-link-item"
              onClick={() => onChangeView('admin')}
              style={{
                ...navLinkStyle('admin'),
                color: currentView === 'admin' ? '#ff9966' : 'rgba(255,153,102,0.75)',
              }}
            >
              <ShieldAlert size={12} color={currentView === 'admin' ? '#ff9966' : 'rgba(255,153,102,0.75)'} />
              Admin Panel
              {currentView === 'admin' && (
                <span style={{ position: 'absolute', bottom: '-2px', left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg,#ff6600,#ff9966)', borderRadius: '2px' }} />
              )}
            </span>
          )}
        </nav>

        {/* Right: user chip + auth button */}
        <div ref={actionsRef} style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {/* Avatar chip */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '8px',
                padding: '5px 10px',
              }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: user.role === 'admin'
                    ? 'linear-gradient(135deg,#ff6600,#ff9966)'
                    : 'linear-gradient(135deg,#00f2fe,#7000ff)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  fontWeight: '700',
                  color: '#080a0f',
                  flexShrink: 0,
                }}>
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-primary)', lineHeight: 1.2, maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user.name}
                  </div>
                  <div style={{
                    fontSize: '9px',
                    color: user.role === 'admin' ? '#ff9966' : 'var(--accent-cyan)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    lineHeight: 1.2,
                  }}>
                    {user.role}
                  </div>
                </div>
              </div>

              <button
                onClick={onLogout}
                className="btn-secondary"
                style={{ padding: '6px 12px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', borderRadius: '8px' }}
              >
                <LogOut size={12} /> Logout
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="btn-primary"
              style={{ padding: '8px 18px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px', borderRadius: '8px' }}
            >
              <User size={14} /> Client Log In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
