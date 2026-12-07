import React, { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import BookingWizard from './components/BookingWizard';
import CustomerDashboard from './pages/CustomerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import { api } from './utils/api';
import { gsap, ScrollTrigger } from './hooks/useGsap';

function App() {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [trackingIdSearch, setTrackingIdSearch] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const mainRef = useRef(null);
  const orb1Ref = useRef(null);
  const orb2Ref = useRef(null);

  // Validate active login session on mount
  useEffect(() => {
    const checkSession = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const profile = await api.auth.getMe();
          setUser(profile);
        } catch (err) {
          console.warn('Session token expired or invalid.');
          localStorage.removeItem('token');
          setUser(null);
        }
      }
    };
    checkSession();
  }, []);

  // Background orb parallax on scroll
  useEffect(() => {
    if (!orb1Ref.current || !orb2Ref.current) return;

    const ctx = gsap.context(() => {
      gsap.to(orb1Ref.current, {
        yPercent: 30,
        xPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5
        }
      });

      gsap.to(orb2Ref.current, {
        yPercent: -25,
        xPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 2
        }
      });
    });

    return () => ctx.revert();
  }, []);

  // Animate page content on view change
  const animatePageIn = useCallback(() => {
    if (!mainRef.current) return;
    gsap.fromTo(mainRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    );
    // Refresh ScrollTrigger for new content
    setTimeout(() => ScrollTrigger.refresh(), 100);
  }, []);

  useEffect(() => {
    animatePageIn();
  }, [currentView, animatePageIn]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setCurrentView('home');
  };

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    if (loggedInUser.role === 'admin') {
      setCurrentView('admin');
    } else {
      setCurrentView('customer');
    }
  };

  const handleBookingSuccess = (booking) => {
    setTrackingIdSearch(booking.bookingId);
    setSelectedServiceId(null);
    setCurrentView('home');
  };

  const handleChangeView = (view) => {
    if (view === 'home') setTrackingIdSearch('');
    if (view !== 'book') setSelectedServiceId(null);
    // Animate out current content, then switch view
    if (mainRef.current) {
      gsap.to(mainRef.current, {
        opacity: 0,
        y: -10,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: () => setCurrentView(view)
      });
    } else {
      setCurrentView(view);
    }
  };

  return (
    <>
      {/* Premium background grid effects */}
      <div className="cyber-background"></div>
      <div className="cyber-glow-orb-1" ref={orb1Ref}></div>
      <div className="cyber-glow-orb-2" ref={orb2Ref}></div>

      {/* Main Navigation */}
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        onOpenAuth={() => setShowAuthModal(true)} 
        onChangeView={handleChangeView} 
        currentView={currentView} 
      />

      {/* Active page views */}
      <main ref={mainRef} style={{ minHeight: 'calc(100vh - 80px)' }}>
        {currentView === 'home' && (
          <Home 
            onChangeView={handleChangeView} 
            initialTrackingId={trackingIdSearch} 
          />
        )}

        {currentView === 'services' && (
          <Services 
            onBookService={(serviceId) => {
              setSelectedServiceId(serviceId);
              handleChangeView('book');
            }} 
          />
        )}
        
        {currentView === 'book' && (
          <BookingWizard 
            user={user} 
            selectedServiceId={selectedServiceId}
            onBookingSuccess={handleBookingSuccess} 
            onGoHome={(trackId) => {
              if (trackId) setTrackingIdSearch(trackId);
              setSelectedServiceId(null);
              handleChangeView('home');
            }} 
          />
        )}

        {currentView === 'about' && (
          <About />
        )}

        {currentView === 'contact' && (
          <Contact />
        )}

        {currentView === 'customer' && user && (
          <CustomerDashboard 
            user={user} 
            onChangeView={(view, serviceId) => {
              if (serviceId) setSelectedServiceId(serviceId);
              handleChangeView(view);
            }} 
          />
        )}

        {currentView === 'admin' && user && user.role === 'admin' && (
          <AdminDashboard 
            user={user} 
          />
        )}
      </main>

      {/* Footer component */}
      <Footer onChangeView={handleChangeView} />

      {/* Login modal overlay */}
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)} 
          onLoginSuccess={handleLoginSuccess} 
        />
      )}
    </>
  );
}

export default App;
