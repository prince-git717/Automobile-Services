import React, { useState, useEffect, useRef } from 'react';
import { Car, Wrench, Calendar, FileText, ArrowRight, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { api } from '../utils/api';
import { gsap } from '../hooks/useGsap';

const STEPS = [
  { title: 'Vehicle Info', icon: Car },
  { title: 'Select Services', icon: Wrench },
  { title: 'Date & Slot', icon: Calendar },
  { title: 'Confirm Details', icon: FileText }
];

const BookingWizard = ({ user, selectedServiceId, onBookingSuccess, onGoHome }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successBooking, setSuccessBooking] = useState(null);
  const [prevStep, setPrevStep] = useState(0);

  // Form Field States
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [selectedServices, setSelectedServices] = useState(
    selectedServiceId ? [selectedServiceId] : []
  );
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [name, setName] = useState(user ? user.name : '');
  const [email, setEmail] = useState(user ? user.email : '');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  // Sync selectedServiceId prop if it changes
  useEffect(() => {
    if (selectedServiceId) {
      setSelectedServices(prev => {
        if (!prev.includes(selectedServiceId)) {
          return [...prev, selectedServiceId];
        }
        return prev;
      });
    }
  }, [selectedServiceId]);

  // Refs
  const wizardRef = useRef(null);
  const stepContentRef = useRef(null);
  const stepsBarRef = useRef(null);
  const successRef = useRef(null);
  const totalRef = useRef(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await api.services.getAll();
        setServices(data);
      } catch (err) {
        console.error('Error fetching services:', err);
      }
    };
    fetchServices();
  }, []);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  // Entrance animation for wizard panel
  useEffect(() => {
    if (!wizardRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(wizardRef.current,
        { opacity: 0, y: 40, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out' }
      );

      // Step bar stagger
      if (stepsBarRef.current) {
        const indicators = stepsBarRef.current.querySelectorAll('.step-indicator');
        gsap.fromTo(indicators,
          { opacity: 0, y: -15, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.1, ease: 'back.out(1.7)', delay: 0.3 }
        );
      }
    }, wizardRef);
    return () => ctx.revert();
  }, []);

  // Direction-aware step transitions
  useEffect(() => {
    if (!stepContentRef.current) return;
    const direction = currentStep > prevStep ? 'left' : 'right';
    const xFrom = direction === 'left' ? 60 : -60;

    gsap.fromTo(stepContentRef.current,
      { opacity: 0, x: xFrom },
      { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out' }
    );

    // Stagger form fields inside
    const fields = stepContentRef.current.querySelectorAll('.wizard-field');
    if (fields.length > 0) {
      gsap.fromTo(fields,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.06, delay: 0.15, ease: 'power2.out' }
      );
    }
  }, [currentStep]);

  // Animate running total change
  useEffect(() => {
    if (!totalRef.current) return;
    gsap.fromTo(totalRef.current,
      { scale: 1.2, color: '#00f2fe' },
      { scale: 1, color: '#00f2fe', duration: 0.4, ease: 'elastic.out(1, 0.5)' }
    );
  }, [selectedServices]);

  // Success card animation
  useEffect(() => {
    if (!successBooking || !successRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(successRef.current,
        { opacity: 0, scale: 0.85, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: 'back.out(1.7)' }
      );

      // Icon burst
      const icon = successRef.current.querySelector('.success-icon');
      if (icon) {
        tl.fromTo(icon,
          { scale: 0, rotation: -180 },
          { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(2)' },
          '-=0.4'
        );
      }

      // Tracking code typewriter effect
      const code = successRef.current.querySelector('.tracking-code');
      if (code) {
        tl.fromTo(code,
          { opacity: 0, y: 10, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.2'
        );
        // Glow pulse
        tl.to(code, {
          boxShadow: '0 0 20px rgba(0, 242, 254, 0.4)',
          duration: 0.6,
          yoyo: true,
          repeat: 2,
          ease: 'sine.inOut'
        });
      }

      // Buttons slide up
      const buttons = successRef.current.querySelectorAll('.success-btn');
      tl.fromTo(buttons,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: 'power2.out' },
        '-=0.8'
      );
    }, successRef);
    return () => ctx.revert();
  }, [successBooking]);

  const getRunningTotal = () => {
    return selectedServices.reduce((total, id) => {
      const svc = services.find(s => s._id === id);
      return total + (svc ? svc.price : 0);
    }, 0);
  };

  const handleServiceToggle = (id) => {
    setSelectedServices(prev => 
      prev.includes(id) ? prev.filter(sId => sId !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    setError('');
    if (currentStep === 0) {
      if (!make || !model || !year || !licensePlate) {
        setError('Please complete all vehicle parameters.');
        return;
      }
    } else if (currentStep === 1) {
      if (selectedServices.length === 0) {
        setError('Please select at least one service option.');
        return;
      }
    } else if (currentStep === 2) {
      if (!bookingDate || !bookingTime) {
        setError('Please select a date and an available slot.');
        return;
      }
    }
    // Animate out, then move
    if (stepContentRef.current) {
      gsap.to(stepContentRef.current, {
        opacity: 0, x: -40, duration: 0.2, ease: 'power2.in',
        onComplete: () => {
          setPrevStep(currentStep);
          setCurrentStep(prev => prev + 1);
        }
      });
    } else {
      setPrevStep(currentStep);
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setError('');
    if (stepContentRef.current) {
      gsap.to(stepContentRef.current, {
        opacity: 0, x: 40, duration: 0.2, ease: 'power2.in',
        onComplete: () => {
          setPrevStep(currentStep);
          setCurrentStep(prev => prev - 1);
        }
      });
    } else {
      setPrevStep(currentStep);
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!name || !email || !phone) {
      setError('Please provide contact details.');
      return;
    }

    setLoading(true);

    const bookingPayload = {
      userId: user ? user.id : null,
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      vehicle: { make, model, year, licensePlate },
      services: selectedServices,
      bookingDate,
      bookingTime,
      notes
    };

    try {
      const booking = await api.bookings.create(bookingPayload);
      setSuccessBooking(booking);
      if (onBookingSuccess) {
        onBookingSuccess(booking);
      }
    } catch (err) {
      setError(err.message || 'Error processing your appointment request.');
    } finally {
      setLoading(false);
    }
  };

  if (successBooking) {
    return (
      <div ref={successRef} className="glass-panel animate-pulse-cyan" style={{
        maxWidth: '560px',
        margin: '40px auto',
        padding: '36px',
        textAlign: 'center',
        border: '1px solid var(--accent-green)',
        animationDuration: '6s'
      }}>
        <div className="success-icon" style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          backgroundColor: 'rgba(0, 230, 118, 0.1)',
          border: '2px solid var(--accent-green)',
          marginBottom: '20px',
          color: 'var(--accent-green)'
        }}>
          <CheckCircle size={32} />
        </div>
        <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '8px' }}>Service Scheduled!</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '20px', lineHeight: '1.5' }}>
          Your service has been requested successfully. Copy and save your unique vehicle status tracking code:
        </p>

        {/* Tracking Card Code */}
        <div className="tracking-code" style={{
          padding: '12px 20px',
          display: 'inline-block',
          backgroundColor: 'var(--bg-tertiary)',
          fontSize: '18px',
          fontWeight: '700',
          letterSpacing: '2px',
          color: 'var(--accent-cyan)',
          border: '1px solid rgba(0, 242, 254, 0.3)',
          borderRadius: '8px',
          marginBottom: '24px',
          fontFamily: 'Space Grotesk'
        }}>
          {successBooking.bookingId}
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '12px', marginBottom: '28px', lineHeight: '1.5' }}>
          Keep this code handy! Paste it on our home page to track your vehicle's servicing stage live in our workshop.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button onClick={() => onGoHome(successBooking.bookingId)} className="success-btn btn-primary" style={{ padding: '10px 20px', fontSize: '13px', borderRadius: '8px' }}>
            Track Live Status
          </button>
          <button onClick={() => onGoHome()} className="success-btn btn-secondary" style={{ padding: '10px 20px', fontSize: '13px', borderRadius: '8px' }}>
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px 80px 24px' }}>

      {/* Full-width Schedule Banner Image */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '300px',
        borderRadius: '0 0 24px 24px',
        overflow: 'hidden',
        marginBottom: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.6)'
      }}>
        <img
          src="/schedule_booking.png"
          alt="Apex Autocare service appointment scheduling"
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
          background: 'linear-gradient(to bottom, rgba(8,10,15,0.3) 0%, rgba(8,10,15,0.82) 100%)'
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
          <h1 style={{
            fontSize: 'clamp(26px, 4vw, 44px)',
            fontWeight: '900',
            marginBottom: '10px',
            background: 'linear-gradient(135deg, #3a8fd1 0%, #f5f7fa 50%, #f5a623 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Schedule Your Service
          </h1>
          <p style={{ color: 'rgba(245,247,250,0.75)', maxWidth: '520px', fontSize: '14px', lineHeight: '1.6' }}>
            Book a precision appointment in under 2 minutes. Choose your service, select your slot, and receive a live tracking code instantly.
          </p>
        </div>
      </div>

      <div ref={wizardRef} className="glass-panel" style={{
        maxWidth: '740px',
        margin: '0 auto',
        padding: '32px',
        border: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
      {/* Step Indicators */}
      <div ref={stepsBarRef} style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '32px',
        borderBottom: '1px solid var(--bg-tertiary)',
        paddingBottom: '16px'
      }}>
        {STEPS.map((step, idx) => {
          const StepIcon = step.icon;
          const isActive = idx === currentStep;
          const isDone = idx < currentStep;

          return (
            <div 
              key={idx} 
              className="step-indicator"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                opacity: isActive || isDone ? 1 : 0.4,
                transition: 'var(--transition-smooth)'
              }}
            >
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '6px',
                backgroundColor: isActive ? 'var(--accent-cyan)' : isDone ? 'rgba(0, 242, 254, 0.1)' : 'var(--bg-tertiary)',
                border: isDone ? '1px solid var(--accent-cyan)' : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isActive ? '#080a0f' : isDone ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontWeight: '700',
                fontSize: '12px'
              }}>
                <StepIcon size={14} />
              </div>
              <div style={{ display: 'block' }}>
                <div style={{ fontSize: '9px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Step {idx + 1}</div>
                <div style={{ fontSize: '12px', fontWeight: '600', color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                  {step.title}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {error && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 14px',
          backgroundColor: 'rgba(255, 95, 0, 0.08)',
          border: '1px solid var(--accent-orange)',
          borderRadius: '8px',
          color: 'var(--accent-orange)',
          fontSize: '12px',
          marginBottom: '20px'
        }}>
          <AlertCircle size={15} />
          <span>{error}</span>
        </div>
      )}

      {/* Forms Area */}
      <div ref={stepContentRef} style={{ minHeight: '260px', marginBottom: '28px' }}>
        {currentStep === 0 && (
          <div>
            <h3 className="wizard-field" style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }} className="gradient-text-neon">Vehicle Setup</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="wizard-field">
                <label className="glass-label" style={{ fontSize: '11px' }}>Vehicle Make</label>
                <input 
                  type="text" 
                  className="glass-input" 
                  placeholder="e.g. BMW, Tesla, Toyota"
                  value={make}
                  onChange={(e) => setMake(e.target.value)}
                  style={{ padding: '12px' }}
                />
              </div>
              <div className="wizard-field">
                <label className="glass-label" style={{ fontSize: '11px' }}>Vehicle Model</label>
                <input 
                  type="text" 
                  className="glass-input" 
                  placeholder="e.g. M3, Model Y, RAV4"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  style={{ padding: '12px' }}
                />
              </div>
              <div className="wizard-field">
                <label className="glass-label" style={{ fontSize: '11px' }}>Manufacture Year</label>
                <input 
                  type="number" 
                  className="glass-input" 
                  placeholder="e.g. 2023"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  style={{ padding: '12px' }}
                />
              </div>
              <div className="wizard-field">
                <label className="glass-label" style={{ fontSize: '11px' }}>License Plate Number</label>
                <input 
                  type="text" 
                  className="glass-input" 
                  placeholder="e.g. APX-9988"
                  value={licensePlate}
                  onChange={(e) => setLicensePlate(e.target.value)}
                  style={{ padding: '12px' }}
                />
              </div>
            </div>
          </div>
        )}

        {currentStep === 1 && (
          <div>
            <h3 className="wizard-field" style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }} className="gradient-text-neon">Service Selection</h3>
            <p className="wizard-field" style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Select all necessary work items. Pricing details sum automatically below.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {services.map(svc => {
                const isSelected = selectedServices.includes(svc._id);
                return (
                  <div 
                    key={svc._id}
                    onClick={() => handleServiceToggle(svc._id)}
                    className="wizard-field glass-panel"
                    style={{
                      padding: '12px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      border: isSelected ? '1px solid var(--accent-cyan)' : '1px solid rgba(255, 255, 255, 0.05)',
                      backgroundColor: isSelected ? 'rgba(0, 242, 254, 0.03)' : 'var(--bg-secondary)',
                      transition: 'var(--transition-smooth)'
                    }}
                  >
                    <div style={{ flex: 1, paddingRight: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontWeight: '600', fontSize: '14px' }}>{svc.name}</span>
                        <span style={{
                          fontSize: '9px',
                          padding: '1px 6px',
                          borderRadius: '4px',
                          backgroundColor: 'var(--bg-tertiary)',
                          color: 'var(--accent-cyan)',
                          fontWeight: '600'
                        }}>
                          {svc.category}
                        </span>
                      </div>
                      <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>{svc.description}</p>
                      <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Duration: {svc.duration}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{
                        fontSize: '16px',
                        fontWeight: '700',
                        color: isSelected ? 'var(--accent-cyan)' : 'var(--text-primary)'
                      }}>
                        ${svc.price}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '16px',
              padding: '12px 16px',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.03)'
            }}>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '500' }}>Running Total:</span>
              <span ref={totalRef} style={{ fontSize: '18px', fontWeight: '800', color: 'var(--accent-cyan)', fontFamily: 'Space Grotesk' }}>
                ${getRunningTotal()}
              </span>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h3 className="wizard-field" style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }} className="gradient-text-neon">Schedule Slots</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="wizard-field">
                <label className="glass-label" style={{ fontSize: '11px' }}>Preferred Date</label>
                <input 
                  type="date" 
                  className="glass-input" 
                  min={new Date().toISOString().split('T')[0]}
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  style={{ padding: '12px' }}
                />
              </div>
              <div className="wizard-field">
                <label className="glass-label" style={{ fontSize: '11px' }}>Time Slot</label>
                <select 
                  className="glass-input" 
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                  style={{ padding: '12px', height: '45px' }}
                >
                  <option value="">Select a slot...</option>
                  <option value="08:00 AM">08:00 AM - Morning</option>
                  <option value="10:00 AM">10:00 AM - Morning</option>
                  <option value="12:00 PM">12:00 PM - Midday</option>
                  <option value="02:00 PM">02:00 PM - Afternoon</option>
                  <option value="04:00 PM">04:00 PM - Afternoon</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div>
            <h3 className="wizard-field" style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }} className="gradient-text-neon">Verification & Notes</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
              <div className="wizard-field">
                <label className="glass-label" style={{ fontSize: '11px' }}>Contact Name</label>
                <input 
                  type="text" 
                  className="glass-input" 
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={user ? true : false}
                  style={{ padding: '12px' }}
                />
              </div>
              <div className="wizard-field">
                <label className="glass-label" style={{ fontSize: '11px' }}>Email Address</label>
                <input 
                  type="email" 
                  className="glass-input" 
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={user ? true : false}
                  style={{ padding: '12px' }}
                />
              </div>
              <div className="wizard-field" style={{ gridColumn: 'span 2' }}>
                <label className="glass-label" style={{ fontSize: '11px' }}>Mobile Phone Number</label>
                <input 
                  type="tel" 
                  className="glass-input" 
                  placeholder="+1 555-0199"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{ padding: '12px' }}
                  required
                />
              </div>
              <div className="wizard-field" style={{ gridColumn: 'span 2' }}>
                <label className="glass-label" style={{ fontSize: '11px' }}>Additional Service Notes</label>
                <textarea 
                  className="glass-input" 
                  style={{ minHeight: '70px', resize: 'vertical', padding: '12px' }}
                  placeholder="e.g. Brake squealing, AC blowing warm air, or oil service checklist requests..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>

            <div className="wizard-field glass-panel" style={{ padding: '16px', backgroundColor: 'var(--bg-secondary)', border: '1px solid rgba(255,255,255,0.03)' }}>
              <h4 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px', color: 'var(--text-secondary)' }}>
                Booking Summary
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Vehicle:</span>
                  <span style={{ fontWeight: '600' }}>{year} {make} {model} ({licensePlate})</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Date & Slot:</span>
                  <span style={{ fontWeight: '600' }}>{bookingDate} at {bookingTime}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Services:</span>
                  <span style={{ fontWeight: '600', textAlign: 'right', maxWidth: '280px' }}>
                    {selectedServices.map(id => services.find(s => s._id === id)?.name).filter(Boolean).join(', ')}
                  </span>
                </div>
                <div style={{ height: '1px', backgroundColor: 'var(--bg-tertiary)', margin: '6px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>Estimated Total Price:</span>
                  <span style={{ fontSize: '16px', fontWeight: '800', color: 'var(--accent-cyan)', fontFamily: 'Space Grotesk' }}>
                    ${getRunningTotal()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Button Controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: '1px solid var(--bg-tertiary)',
        paddingTop: '20px'
      }}>
        {currentStep > 0 ? (
          <button onClick={handleBack} className="btn-secondary" style={{ padding: '8px 18px', fontSize: '13px', borderRadius: '8px' }}>
            <ArrowLeft size={14} /> Back
          </button>
        ) : (
          <div />
        )}

        {currentStep < STEPS.length - 1 ? (
          <button onClick={handleNext} className="btn-primary" style={{ padding: '8px 18px', fontSize: '13px', borderRadius: '8px' }}>
            Next Step <ArrowRight size={14} />
          </button>
        ) : (
          <button onClick={handleSubmit} className="btn-primary" style={{
            background: 'linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-purple) 100%)',
            boxShadow: '0 0 12px rgba(0, 242, 254, 0.2)',
            padding: '10px 22px',
            fontSize: '13px',
            borderRadius: '8px'
          }} disabled={loading}>
            {loading ? 'Submitting...' : 'Confirm & Schedule'}
          </button>
        )}
      </div>
    </div>
    </div>
  );
};

export default BookingWizard;
