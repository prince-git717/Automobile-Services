import React, { useState, useEffect, useRef } from 'react';
import { User, Car, Calendar, Receipt, AlertCircle, RefreshCw, BarChart3, Wrench, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { api } from '../utils/api';
import StatusTimeline from '../components/StatusTimeline';
import { gsap } from '../hooks/useGsap';

const CustomerDashboard = ({ user, onChangeView }) => {
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeReceipt, setActiveReceipt] = useState(null);

  // Refs
  const dashRef = useRef(null);
  const headerRef = useRef(null);
  const statsRef = useRef(null);
  const activeRef = useRef(null);
  const pastRef = useRef(null);
  const receiptBackdropRef = useRef(null);
  const receiptPanelRef = useRef(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError('');
    try {
      const bookingsData = await api.bookings.getAll();
      setBookings(bookingsData);
      
      const servicesData = await api.services.getAll();
      setServices(servicesData);
    } catch (err) {
      setError('Failed to retrieve your garage history records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  // Header entrance animation
  useEffect(() => {
    if (!headerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: -30, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out' }
      );
    });
    return () => ctx.revert();
  }, []);

  // Animate booking cards after load
  useEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      // Stats count-in
      if (statsRef.current) {
        const statBoxes = statsRef.current.querySelectorAll('.stat-metric-box');
        gsap.fromTo(statBoxes,
          { opacity: 0, y: 15, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' }
        );
      }

      // Active bookings cascade
      if (activeRef.current) {
        const heading = activeRef.current.querySelector('.section-heading');
        if (heading) {
          gsap.fromTo(heading,
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' }
          );
        }

        const cards = activeRef.current.querySelectorAll('.booking-card');
        gsap.fromTo(cards,
          { opacity: 0, y: 30, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.15, delay: 0.2, ease: 'power3.out' }
        );

        // Empty state bounce
        const emptyState = activeRef.current.querySelector('.empty-state');
        if (emptyState) {
          gsap.fromTo(emptyState,
            { opacity: 0, scale: 0.85 },
            { opacity: 1, scale: 1, duration: 0.6, delay: 0.2, ease: 'back.out(1.7)' }
          );
          const icon = emptyState.querySelector('.empty-icon');
          if (icon) {
            gsap.fromTo(icon,
              { y: -10 },
              { y: 10, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut' }
            );
          }
        }
      }

      // Past bookings stagger
      if (pastRef.current) {
        const heading = pastRef.current.querySelector('.section-heading');
        if (heading) {
          gsap.fromTo(heading,
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.5, delay: 0.3, ease: 'power2.out' }
          );
        }

        const rows = pastRef.current.querySelectorAll('.past-booking-row');
        gsap.fromTo(rows,
          { opacity: 0, x: 30 },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.08, delay: 0.4, ease: 'power2.out' }
        );
      }
    }, dashRef);

    return () => ctx.revert();
  }, [loading, bookings]);

  // Invoice modal fly-in
  useEffect(() => {
    if (!activeReceipt || !receiptBackdropRef.current || !receiptPanelRef.current) return;
    const tl = gsap.timeline();
    tl.fromTo(receiptBackdropRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: 'power2.out' }
    );
    tl.fromTo(receiptPanelRef.current,
      { opacity: 0, scale: 0.85, y: 30 },
      { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.7)' },
      '-=0.15'
    );
  }, [activeReceipt]);

  const handleCloseReceipt = () => {
    const tl = gsap.timeline({
      onComplete: () => setActiveReceipt(null)
    });
    tl.to(receiptPanelRef.current, {
      opacity: 0, scale: 0.85, y: 30,
      duration: 0.3, ease: 'power2.in'
    });
    tl.to(receiptBackdropRef.current, {
      opacity: 0, duration: 0.2, ease: 'power2.in'
    }, '-=0.15');
  };

  // Derive stats
  const activeBookings = bookings.filter(b => b.status !== 'Completed' && b.status !== 'Cancelled');
  const pastBookings = bookings.filter(b => b.status === 'Completed' || b.status === 'Cancelled');
  
  const totalSpent = bookings
    .filter(b => b.status === 'Completed')
    .reduce((sum, b) => sum + b.totalPrice, 0);

  // Derive unique vehicles
  const uniqueVehiclesMap = {};
  bookings.forEach(b => {
    if (b.vehicle && b.vehicle.licensePlate) {
      const key = `${b.vehicle.year}-${b.vehicle.make}-${b.vehicle.model}-${b.vehicle.licensePlate}`.toLowerCase();
      if (!uniqueVehiclesMap[key]) {
        uniqueVehiclesMap[key] = b.vehicle;
      }
    }
  });
  const uniqueVehicles = Object.values(uniqueVehiclesMap);

  // Derive SVG chart counts by category
  const getCategoryStats = () => {
    const stats = { Maintenance: 0, Diagnostics: 0, Repairs: 0, Detailing: 0, Washing: 0 };
    bookings.forEach(b => {
      (b.services || []).forEach(s => {
        const cat = s.category || 'Maintenance';
        if (stats[cat] !== undefined) {
          stats[cat]++;
        } else if (cat === 'Washing') {
          stats.Washing++;
        }
      });
    });
    return stats;
  };
  const categoryStats = getCategoryStats();
  const maxStatCount = Math.max(...Object.values(categoryStats), 1);

  // Helper for quick booking
  const handleQuickBook = (serviceName) => {
    const svc = services.find(s => s.name.toLowerCase().includes(serviceName.toLowerCase()));
    if (svc) {
      onChangeView('book', svc._id);
    } else {
      onChangeView('book');
    }
  };

  return (
    <div ref={dashRef} style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 80px 24px' }}>
      
      {/* Dashboard Top User Card */}
      <div ref={headerRef} className="glass-panel" style={{
        padding: '24px 30px',
        marginBottom: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        border: '1px solid rgba(0, 242, 254, 0.15)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-tertiary)',
            border: '2px solid var(--accent-cyan)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-cyan)'
          }}>
            <User size={24} />
          </div>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: '800' }}>Garage Client Dashboard</h1>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Logged in as: <strong>{user.name}</strong> ({user.email})
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={fetchDashboardData} className="btn-secondary" style={{ padding: '8px 14px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', borderRadius: '8px' }}>
            <RefreshCw size={13} /> Refresh
          </button>
          <button onClick={() => onChangeView('book')} className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px', borderRadius: '8px' }}>
            Book Service Ticket
          </button>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Accessing secure workshop database...</p>
        </div>
      ) : error ? (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '14px',
          backgroundColor: 'rgba(255, 95, 0, 0.08)',
          border: '1px solid var(--accent-orange)',
          borderRadius: '8px',
          color: 'var(--accent-orange)',
          maxWidth: '520px',
          margin: '0 auto',
          fontSize: '13px'
        }}>
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Analytics telemetry metrics grid & Mini spending chart */}
          <div ref={statsRef} style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px'
          }}>
            {/* Stat Box 1: Total Spent */}
            <div className="stat-metric-box glass-panel" style={{ padding: '20px', borderLeft: '3px solid var(--accent-green)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '11px', textTransform: 'uppercase', fontWeight: '700' }}>
                <span>Total Spent</span>
                <span>USD</span>
              </div>
              <h2 style={{ fontSize: '26px', fontWeight: '800', margin: '8px 0 4px 0', fontFamily: 'Space Grotesk', color: 'var(--text-primary)' }}>
                ${totalSpent}
              </h2>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>From completed invoice statements</p>
            </div>

            {/* Stat Box 2: Queue Tickets */}
            <div className="stat-metric-box glass-panel" style={{ padding: '20px', borderLeft: '3px solid var(--accent-cyan)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '11px', textTransform: 'uppercase', fontWeight: '700' }}>
                <span>Active Workshop Queue</span>
                <span>Tickets</span>
              </div>
              <h2 style={{ fontSize: '26px', fontWeight: '800', margin: '8px 0 4px 0', fontFamily: 'Space Grotesk', color: 'var(--accent-cyan)' }}>
                {activeBookings.length}
              </h2>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Vehicles currently inside garage bays</p>
            </div>

            {/* Stat Box 3: Total Bookings */}
            <div className="stat-metric-box glass-panel" style={{ padding: '20px', borderLeft: '3px solid var(--accent-purple)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '11px', textTransform: 'uppercase', fontWeight: '700' }}>
                <span>All-Time Tickets</span>
                <span>Count</span>
              </div>
              <h2 style={{ fontSize: '26px', fontWeight: '800', margin: '8px 0 4px 0', fontFamily: 'Space Grotesk', color: 'var(--text-primary)' }}>
                {bookings.length}
              </h2>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Aggregate booking tickets submitted</p>
            </div>
          </div>

          {/* Dynamic SVG Category Chart Panel */}
          <div className="glass-panel" style={{ padding: '24px', border: '1px solid rgba(112, 0, 255, 0.12)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <BarChart3 size={16} color="var(--accent-cyan)" />
              <h3 style={{ fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Servicing Category Telemetry (Booked Services Count)
              </h3>
            </div>
            
            {bookings.length === 0 ? (
              <div style={{ padding: '20px 0', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)' }}>
                No database metrics available. Schedule a service package to populate tracking telemetry.
              </div>
            ) : (
              <div style={{ width: '100%', overflowX: 'auto' }}>
                <svg viewBox="0 0 600 160" style={{ width: '100%', minWidth: '450px', height: 'auto', display: 'block' }}>
                  <defs>
                    <linearGradient id="cyan-glow" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#0072ff" />
                      <stop offset="100%" stopColor="#00f2fe" />
                    </linearGradient>
                    <linearGradient id="purple-glow" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#7000ff" />
                      <stop offset="100%" stopColor="#b92b27" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Bar Chart Rows */}
                  {Object.keys(categoryStats).map((cat, idx) => {
                    const count = categoryStats[cat];
                    const barWidth = Math.max((count / maxStatCount) * 400, 8); // min width for visibility
                    const yPos = 15 + idx * 28;

                    return (
                      <g key={cat}>
                        {/* Label */}
                        <text x="10" y={yPos + 12} fill="var(--text-secondary)" fontSize="10.5" fontFamily="var(--font-main)" fontWeight="600">
                          {cat}
                        </text>

                        {/* Background Bar track */}
                        <rect x="110" y={yPos} width="400" height="15" rx="3" fill="var(--bg-tertiary)" opacity="0.4" />

                        {/* Glowing Colored Bar */}
                        <rect 
                          x="110" 
                          y={yPos} 
                          width={barWidth} 
                          height="15" 
                          rx="3" 
                          fill={idx % 2 === 0 ? 'url(#cyan-glow)' : 'url(#purple-glow)'} 
                        />

                        {/* Count Label */}
                        <text x={115 + barWidth} y={yPos + 12} fill="var(--text-primary)" fontSize="10" fontFamily="Space Grotesk" fontWeight="700">
                          {count}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}
          </div>

          {/* Desktop Dashboard Grid (65% / 35%) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '30px',
            alignItems: 'flex-start'
          }}>
            
            {/* Left Column: Active workshop queue and past invoices */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', gridColumn: 'span 2' }}>
              
              {/* Active Workshop Queue */}
              <div ref={activeRef}>
                <h2 className="section-heading gradient-text-cyan" style={{ fontSize: '16px', fontWeight: '800', marginBottom: '16px', borderBottom: '1px solid var(--bg-tertiary)', paddingBottom: '8px' }}>
                  Active Workshop Queue ({activeBookings.length})
                </h2>

                {activeBookings.length === 0 ? (
                  <div className="empty-state glass-panel" style={{ padding: '36px', textAlign: 'center' }}>
                    <div className="empty-icon"><Car size={32} color="var(--text-muted)" style={{ marginBottom: '10px' }} /></div>
                    <h3 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '4px' }}>No active repairs on file</h3>
                    <p style={{ fontSize: '12px', color: 'var(--text-secondary)', maxWidth: '380px', margin: '0 auto 16px auto', lineHeight: '1.4' }}>
                      There are no active diagnostic tickets running in our repair bays for your vehicles.
                    </p>
                    <button onClick={() => onChangeView('book')} className="btn-primary" style={{ padding: '8px 18px', fontSize: '13px', borderRadius: '8px' }}>
                      Schedule Service
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {activeBookings.map(booking => (
                      <div key={booking._id} className="booking-card glass-panel" style={{
                        padding: '20px 24px',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        backgroundColor: 'var(--bg-secondary)'
                      }}>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '12px',
                          borderBottom: '1px solid var(--bg-tertiary)',
                          paddingBottom: '12px',
                          marginBottom: '16px'
                        }}>
                          <div>
                            <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)' }}>
                              {booking.vehicle.year} {booking.vehicle.make} {booking.vehicle.model}
                            </h3>
                            <div style={{ fontSize: '10.5px', color: 'var(--text-muted)', marginTop: '2px' }}>
                              License Plate: <strong style={{ color: 'var(--text-secondary)' }}>{booking.vehicle.licensePlate}</strong> | Tracking Reference: <strong style={{ color: 'var(--accent-cyan)' }}>{booking.bookingId}</strong>
                            </div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <span style={{
                              fontSize: '9px',
                              padding: '2px 8px',
                              borderRadius: '10px',
                              backgroundColor: 'rgba(0, 242, 254, 0.08)',
                              color: 'var(--accent-cyan)',
                              fontWeight: '700',
                              border: '1px solid rgba(0, 242, 254, 0.25)'
                            }}>
                              {booking.status.toUpperCase()}
                            </span>
                            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                              Est: <strong>${booking.totalPrice}</strong>
                            </div>
                          </div>
                        </div>

                        <StatusTimeline currentStatus={booking.status} statusHistory={booking.statusHistory} />

                        {booking.adminNotes && (
                          <div style={{
                            marginTop: '16px',
                            padding: '10px 14px',
                            backgroundColor: 'rgba(112, 0, 255, 0.04)',
                            border: '1px solid rgba(112, 0, 255, 0.15)',
                            borderRadius: '8px',
                            fontSize: '11px'
                          }}>
                            <strong style={{ color: 'var(--accent-purple)', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>
                              Technician Comments
                            </strong>
                            <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                              "{booking.adminNotes}"
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Past Invoices and History */}
              <div ref={pastRef}>
                <h2 className="section-heading gradient-text-purple" style={{ fontSize: '16px', fontWeight: '800', marginBottom: '16px', borderBottom: '1px solid var(--bg-tertiary)', paddingBottom: '8px' }}>
                  Service History & Invoices ({pastBookings.length})
                </h2>

                {pastBookings.length === 0 ? (
                  <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
                    <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>No completed operations or invoices found.</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {pastBookings.map(booking => {
                      const dateObj = new Date(booking.createdAt);
                      const formattedDate = dateObj.toLocaleDateString(undefined, { 
                         month: 'short', 
                         day: 'numeric', 
                         year: 'numeric' 
                      });

                      return (
                        <div 
                          key={booking._id} 
                          className="past-booking-row glass-panel"
                          style={{
                            padding: '12px 18px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            border: '1px solid rgba(255, 255, 255, 0.04)',
                            backgroundColor: 'rgba(22, 28, 36, 0.15)'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: '6px',
                              backgroundColor: booking.status === 'Completed' ? 'rgba(0, 230, 118, 0.08)' : 'rgba(255, 95, 0, 0.08)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: booking.status === 'Completed' ? 'var(--accent-green)' : 'var(--accent-orange)'
                            }}>
                              <Receipt size={18} />
                            </div>
                            <div>
                              <h4 style={{ fontSize: '12.5px', fontWeight: '600' }}>
                                {booking.vehicle.year} {booking.vehicle.make} {booking.vehicle.model}
                              </h4>
                              <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>
                                Date: {formattedDate} | Tracking: {booking.bookingId}
                              </div>
                            </div>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <div style={{ textAlign: 'right' }}>
                              <div style={{ fontSize: '12.5px', fontWeight: '700', color: booking.status === 'Completed' ? 'var(--accent-green)' : 'var(--text-muted)' }}>
                                ${booking.totalPrice}
                              </div>
                              <div style={{ fontSize: '9px', color: 'var(--text-muted)' }}>
                                {booking.status}
                              </div>
                            </div>
                            
                            <button 
                              onClick={() => setActiveReceipt(booking)}
                              className="btn-secondary" 
                              style={{ padding: '5px 10px', fontSize: '10px', borderRadius: '6px' }}
                            >
                              Invoice
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Vehicle inventory & recommended items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              
              {/* My Registered Garage */}
              <div className="glass-panel" style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', borderBottom: '1px solid var(--bg-tertiary)', paddingBottom: '10px', marginBottom: '14px', color: 'var(--text-primary)' }}>
                  My Registered Garage
                </h3>
                
                {uniqueVehicles.length === 0 ? (
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center', padding: '10px 0' }}>
                    No vehicle records found. Book a service slot to register.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {uniqueVehicles.map((car, idx) => (
                      <div key={idx} style={{
                        padding: '10px 14px',
                        borderRadius: '8px',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid rgba(255, 255, 255, 0.03)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <Car size={16} color="var(--accent-cyan)" />
                          <div>
                            <p style={{ fontSize: '12px', fontWeight: '600' }}>{car.year} {car.make}</p>
                            <p style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{car.model} • {car.licensePlate}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => {
                            // Go straight to booking with vehicle info prefilled if we want, or just book wizard
                            onChangeView('book');
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--accent-cyan)',
                            fontSize: '10px',
                            cursor: 'pointer',
                            fontWeight: '600'
                          }}
                        >
                          Book For Car
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Preventative recommendations */}
              <div className="glass-panel" style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', borderBottom: '1px solid var(--bg-tertiary)', paddingBottom: '10px', marginBottom: '14px', color: 'var(--text-primary)' }}>
                  Care Recommendations
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {/* Rec 1: Washing */}
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(0, 242, 254, 0.02)', border: '1px solid rgba(0, 242, 254, 0.08)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                      <Sparkles size={13} color="var(--accent-cyan)" />
                      <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--accent-cyan)', textTransform: 'uppercase' }}>Recommended Wash</span>
                    </div>
                    <h4 style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-primary)' }}>Elite Hydrolink Foam Wash & Wax</h4>
                    <p style={{ fontSize: '10px', color: 'var(--text-secondary)', margin: '4px 0 8px 0', lineHeight: '1.4' }}>
                      Maintain ceramic shine & lift road dust. Recommended every 2-4 weeks.
                    </p>
                    <button 
                      onClick={() => handleQuickBook('Foam Wash')}
                      className="btn-secondary" 
                      style={{ width: '100%', padding: '5px', fontSize: '10px', borderRadius: '4px', height: '24px' }}
                    >
                      Quick Book ($55)
                    </button>
                  </div>

                  {/* Rec 2: Maintenance */}
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(112, 0, 255, 0.02)', border: '1px solid rgba(112, 0, 255, 0.08)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                      <Wrench size={13} color="var(--accent-purple)" />
                      <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--accent-purple)', textTransform: 'uppercase' }}>Periodic Servicing</span>
                    </div>
                    <h4 style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-primary)' }}>Apex Periodic General Servicing</h4>
                    <p style={{ fontSize: '10px', color: 'var(--text-secondary)', margin: '4px 0 8px 0', lineHeight: '1.4' }}>
                      Full 50-point diagnostics scan, fluid checks, filter swaps. Every 6 months.
                    </p>
                    <button 
                      onClick={() => handleQuickBook('General Servicing')}
                      className="btn-secondary" 
                      style={{ width: '100%', padding: '5px', fontSize: '10px', borderRadius: '4px', height: '24px' }}
                    >
                      Quick Book ($180)
                    </button>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* Invoice modal overlay */}
      {activeReceipt && (
        <div ref={receiptBackdropRef} style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(4, 6, 8, 0.8)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '1000',
          opacity: 0
        }}>
          <div ref={receiptPanelRef} className="glass-panel" style={{
            width: '90%',
            maxWidth: '420px',
            padding: '24px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            opacity: 0
          }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '12px' }} className="gradient-text-cyan">Digital Invoice Summary</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px', borderBottom: '1px solid var(--bg-tertiary)', paddingBottom: '12px', marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Tracking Code:</span>
                <span style={{ fontWeight: '700', fontFamily: 'Space Grotesk' }}>{activeReceipt.bookingId}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Vehicle Model:</span>
                <span style={{ fontWeight: '600' }}>{activeReceipt.vehicle.year} {activeReceipt.vehicle.make} {activeReceipt.vehicle.model}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>License Plate:</span>
                <span style={{ fontWeight: '600' }}>{activeReceipt.vehicle.licensePlate}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Completed Date:</span>
                <span>{activeReceipt.bookingDate} ({activeReceipt.bookingTime})</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Client Name:</span>
                <span>{activeReceipt.customerName}</span>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <strong style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                Completed Service Items
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {(activeReceipt.serviceNames || []).map((name, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
                    <span>• {name}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>Fitted & Calibrated</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              padding: '10px 14px',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: '6px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
              border: '1px solid rgba(255, 255, 255, 0.03)'
            }}>
              <strong style={{ fontSize: '12px' }}>Total Amount Paid:</strong>
              <span style={{ fontSize: '16px', fontWeight: '800', color: 'var(--accent-green)', fontFamily: 'Space Grotesk' }}>
                ${activeReceipt.totalPrice}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={handleCloseReceipt} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '11px', borderRadius: '6px' }}>
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;
