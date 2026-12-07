import React, { useState, useRef, useEffect } from 'react';
import { X, Mail, Lock, User, AlertCircle } from 'lucide-react';
import { api } from '../utils/api';
import { gsap } from '../hooks/useGsap';

const AuthModal = ({ onClose, onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const backdropRef = useRef(null);
  const panelRef = useRef(null);
  const formFieldsRef = useRef(null);
  const closeRef = useRef(null);

  // Entrance animation
  useEffect(() => {
    if (!backdropRef.current || !panelRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Backdrop fades in
      tl.fromTo(backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );

      // Panel scales up with elastic ease
      tl.fromTo(panelRef.current,
        { opacity: 0, scale: 0.8, y: 40 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.7)' },
        '-=0.15'
      );

      // Close button rotates in
      tl.fromTo(closeRef.current,
        { opacity: 0, rotation: -90, scale: 0 },
        { opacity: 1, rotation: 0, scale: 1, duration: 0.4, ease: 'back.out(2)' },
        '-=0.3'
      );

      // Form fields stagger up
      if (formFieldsRef.current) {
        const fields = formFieldsRef.current.querySelectorAll('.auth-field');
        tl.fromTo(fields,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.35, stagger: 0.07, ease: 'power2.out' },
          '-=0.25'
        );
      }
    });

    return () => ctx.revert();
  }, []);

  // Animate fields when toggling login/register
  useEffect(() => {
    if (!formFieldsRef.current) return;
    const fields = formFieldsRef.current.querySelectorAll('.auth-field');
    gsap.fromTo(fields,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.3, stagger: 0.05, ease: 'power2.out' }
    );
  }, [isLogin]);

  const handleClose = () => {
    // Animate out then close
    const tl = gsap.timeline({
      onComplete: onClose
    });
    tl.to(panelRef.current, {
      opacity: 0, scale: 0.85, y: 30,
      duration: 0.3, ease: 'power2.in'
    });
    tl.to(backdropRef.current, {
      opacity: 0, duration: 0.2, ease: 'power2.in'
    }, '-=0.15');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let data;
      if (isLogin) {
        data = await api.auth.login(email, password);
      } else {
        data = await api.auth.register(name, email, password);
      }
      
      localStorage.setItem('token', data.token);
      onLoginSuccess(data.user);
      onClose();
    } catch (err) {
      setError(err.message || 'Authentication request failed. Please verify credentials.');
      // Shake the panel on error
      gsap.fromTo(panelRef.current,
        { x: -8 },
        { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={backdropRef} style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(4, 6, 8, 0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: '1000',
      opacity: 0
    }}>
      <div ref={panelRef} className="glass-panel animate-pulse-cyan" style={{
        width: '90%',
        maxWidth: '420px',
        padding: '36px',
        position: 'relative',
        animationDuration: '6s',
        border: '1px solid rgba(0, 242, 254, 0.25)',
        opacity: 0
      }}>
        {/* Close Modal Button */}
        <button 
          ref={closeRef}
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'none',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            transition: 'var(--transition-smooth)'
          }}
          onMouseEnter={(e) => e.target.style.color = 'var(--accent-cyan)'}
          onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
        >
          <X size={18} />
        </button>

        {/* Heading Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '700', letterSpacing: '0.5px' }} className="gradient-text-neon">
            {isLogin ? 'Welcome Back' : 'Join Apex Autocare'}
          </h2>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {isLogin ? 'Log in to track your car status and review work histories' : 'Create an account to book schedules and save progress'}
          </p>
        </div>

        {/* Modal Submit Form */}
        <form ref={formFieldsRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {error && (
            <div className="auth-field" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 12px',
              backgroundColor: 'rgba(255, 95, 0, 0.08)',
              border: '1px solid var(--accent-orange)',
              borderRadius: '8px',
              color: 'var(--accent-orange)',
              fontSize: '12px'
            }}>
              <AlertCircle size={15} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          {!isLogin && (
            <div className="auth-field">
              <label className="glass-label" style={{ fontSize: '11px' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-muted)' }}>
                  <User size={15} />
                </span>
                <input 
                  type="text" 
                  className="glass-input" 
                  placeholder="John Doe"
                  style={{ paddingLeft: '40px', padding: '12px 14px 12px 40px' }}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div className="auth-field">
            <label className="glass-label" style={{ fontSize: '11px' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-muted)' }}>
                <Mail size={15} />
              </span>
              <input 
                type="email" 
                className="glass-input" 
                placeholder="email@example.com"
                style={{ paddingLeft: '40px', padding: '12px 14px 12px 40px' }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label className="glass-label" style={{ fontSize: '11px' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-muted)' }}>
                <Lock size={15} />
              </span>
              <input 
                type="password" 
                className="glass-input" 
                placeholder="••••••••"
                style={{ paddingLeft: '40px', padding: '12px 14px 12px 40px' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <button 
              type="submit" 
              className="btn-primary" 
              style={{ width: '100%', padding: '12px', marginTop: '6px', borderRadius: '8px' }}
              disabled={loading}
            >
              {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </div>
        </form>

        {/* Swap Login/Register modes */}
        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '12px', color: 'var(--text-secondary)' }}>
          {isLogin ? "New to the service? " : 'Already have an account? '}
          <span 
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            style={{
              color: 'var(--accent-cyan)',
              cursor: 'pointer',
              fontWeight: '600',
              textDecoration: 'underline'
            }}
          >
            {isLogin ? 'Sign Up' : 'Log In'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
