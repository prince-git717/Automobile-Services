import React, { useState, useEffect, useRef } from 'react';
import { Search, Sparkles, ShieldCheck, Flame, Wrench, RefreshCw, ArrowRight, Check, Compass } from 'lucide-react';
import { api } from '../utils/api';
import { gsap } from '../hooks/useGsap';

const CATEGORIES = ['All', 'Maintenance', 'Diagnostics', 'Repairs', 'Detailing', 'Washing'];

const Services = ({ onBookService }) => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedServiceId, setExpandedServiceId] = useState(null);

  const containerRef = useRef(null);
  const cardsGridRef = useRef(null);

  const fetchServices = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.services.getAll();
      setServices(data);
    } catch (err) {
      setError('Unable to fetch services catalog from workshop database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // GSAP animation on load & catalog filter
  useEffect(() => {
    if (loading || services.length === 0 || !cardsGridRef.current) return;

    const cards = cardsGridRef.current.querySelectorAll('.service-catalog-card');
    if (cards.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo(cards,
          { opacity: 0, y: 30, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' }
        );
      }, cardsGridRef);
      return () => ctx.revert();
    }
  }, [loading, selectedCategory, searchQuery, services]);

  const filteredServices = services.filter(svc => {
    const matchesCategory = selectedCategory === 'All' || svc.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = svc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          svc.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'maintenance': return <Wrench size={16} />;
      case 'diagnostics': return <Compass size={16} />;
      case 'repairs': return <Flame size={16} />;
      case 'detailing': return <Sparkles size={16} />;
      case 'washing': return <Sparkles size={16} />;
      default: return <ShieldCheck size={16} />;
    }
  };

  const getServiceHighlights = (name, category) => {
    // Generate custom premium bullet points based on category/name for full functionality
    if (category.toLowerCase() === 'washing') {
      return [
        'Multi-stage high-pressure foam bath',
        'Non-abrasive microfiber towel dry',
        'Detailed tire dressing & rim polishing',
        'Streak-free interior & exterior glass cleaning'
      ];
    } else if (category.toLowerCase() === 'detailing') {
      return [
        'Clay-bar decontamination & paint preparation',
        'Dual-action machine paint enhancement & polish',
        'Deep steam cleaning & sanitization of carpets & seats',
        'Premium synthetic polymer protection coat application'
      ];
    } else if (name.toLowerCase().includes('oil')) {
      return [
        'Full drain of old oil & replacement with premium synthetic oil',
        'OEM-certified oil filter installation',
        'Under-hood fluid check & top-off (coolant, washer fluid)',
        'Comprehensive chassis & suspension check'
      ];
    } else if (category.toLowerCase() === 'maintenance') {
      return [
        'Thorough mechanical integrity checks',
        'Precision adjustments according to manufacturer guidelines',
        'Fluid analysis & system checks',
        'Road-test calibration by certified technician'
      ];
    } else {
      return [
        'Computerized telemetry & sensor diagnostics',
        'Full safety system integrity review',
        'Technician certified inspection checklist',
        'Written parts replacement blueprint & itemized quote'
      ];
    }
  };

  return (
    <div ref={containerRef} style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 80px 24px' }}>
      
      {/* Page Header */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1
          style={{
            fontSize: 'clamp(28px, 4vw, 42px)',
            fontWeight: '900',
            marginBottom: '12px',
            background: 'linear-gradient(135deg, #f5a623 0%, #f5f7fa 55%, #e8c97a 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          Precision Service Catalog
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0 auto', fontSize: '14px', lineHeight: '1.6' }}>
          Explore our certified repair, diagnostics, washing and premium detailing services. Book instant slots directly with pre-populated configurations.
        </p>
      </div>

      {/* Services Workshop Image Banner */}
      <div style={{
        marginBottom: '36px',
        borderRadius: '18px',
        overflow: 'hidden',
        position: 'relative',
        border: '1px solid rgba(245,166,35,0.12)',
        boxShadow: '0 16px 48px rgba(0,0,0,0.5)'
      }}>
        <img
          src="/services_workshop.png"
          alt="Certified technician running diagnostics on a vehicle in our service workshop"
          style={{
            width: '100%',
            height: '320px',
            objectFit: 'cover',
            objectPosition: 'center 30%',
            display: 'block'
          }}
        />
        {/* Bottom fade overlay */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '140px',
          background: 'linear-gradient(to top, rgba(8,10,15,0.9) 0%, transparent 100%)'
        }} />
        {/* Stats bar overlay */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '24px',
          right: '24px',
          display: 'flex',
          gap: '24px',
          flexWrap: 'wrap'
        }}>
          {[
            { value: '500+', label: 'Services Completed' },
            { value: '98%', label: 'Customer Satisfaction' },
            { value: '24hr', label: 'Average Turnaround' },
            { value: 'ASE', label: 'Certified Technicians' }
          ].map((stat) => (
            <div key={stat.label} style={{
              backgroundColor: 'rgba(8,10,15,0.65)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(245,166,35,0.2)',
              borderRadius: '8px',
              padding: '8px 14px'
            }}>
              <div style={{ fontSize: '15px', fontWeight: '800', color: '#f5a623' }}>{stat.value}</div>
              <div style={{ fontSize: '10px', color: '#8e9bb0' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel" style={{
        padding: '20px 24px',
        marginBottom: '36px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '16px',
        border: '1px solid rgba(0, 242, 254, 0.1)'
      }}>
        {/* Category Tabs */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setExpandedServiceId(null);
              }}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: selectedCategory === cat ? '1px solid var(--accent-cyan)' : '1px solid rgba(255, 255, 255, 0.05)',
                backgroundColor: selectedCategory === cat ? 'rgba(0, 242, 254, 0.08)' : 'var(--bg-tertiary)',
                color: selectedCategory === cat ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
          <span style={{ position: 'absolute', left: '12px', top: '11px', color: 'var(--text-muted)' }}>
            <Search size={14} />
          </span>
          <input
            type="text"
            className="glass-input"
            placeholder="Search catalog items..."
            style={{ padding: '8px 12px 8px 36px', fontSize: '13px' }}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setExpandedServiceId(null);
            }}
          />
        </div>
      </div>

      {/* Services Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Loading service catalog database...</p>
        </div>
      ) : error ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: 'var(--accent-orange)', fontSize: '13px' }}>{error}</p>
          <button onClick={fetchServices} className="btn-secondary" style={{ marginTop: '12px', padding: '6px 14px', borderRadius: '6px', fontSize: '11px' }}>
            <RefreshCw size={12} /> Retry Connection
          </button>
        </div>
      ) : filteredServices.length === 0 ? (
        <div className="glass-panel" style={{ padding: '48px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>No catalog items found matching your filters.</p>
        </div>
      ) : (
        <div ref={cardsGridRef} style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {filteredServices.map(svc => {
            const isExpanded = expandedServiceId === svc._id;
            const highlights = getServiceHighlights(svc.name, svc.category);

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
                className="service-catalog-card glass-panel"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  padding: 0,
                  border: isExpanded ? '1px solid #f5a623' : '1px solid rgba(255, 255, 255, 0.05)',
                  boxShadow: isExpanded ? '0 8px 32px 0 rgba(245,166,35,0.08)' : 'none',
                  transition: 'border-color 0.3s ease, box-shadow 0.3s ease'
                }}
              >
                {/* Card Image */}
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
                    background: 'linear-gradient(to bottom, rgba(8,10,15,0.05) 0%, rgba(8,10,15,0.7) 100%)'
                  }} />
                  {/* Category badge */}
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '10px',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    color: '#f5a623',
                    backgroundColor: 'rgba(8,10,15,0.72)',
                    backdropFilter: 'blur(6px)',
                    padding: '3px 10px',
                    borderRadius: '20px',
                    border: '1px solid rgba(245,166,35,0.3)'
                  }}>
                    {getCategoryIcon(svc.category)}
                    <span>{svc.category}</span>
                  </div>
                  {/* Price badge */}
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '12px',
                    fontSize: '20px',
                    fontWeight: '800',
                    fontFamily: 'Space Grotesk',
                    color: '#f5f7fa',
                    textShadow: '0 2px 8px rgba(0,0,0,0.7)'
                  }}>
                    ${svc.price}
                  </div>
                </div>

                {/* Card Body */}
                <div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  {/* Title */}
                  <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
                    {svc.name}
                  </h3>

                  {/* Short Description */}
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '14px' }}>
                    {svc.description}
                  </p>

                  {/* Highlights accordion */}
                  {isExpanded && (
                    <div style={{
                      borderTop: '1px solid rgba(255, 255, 255, 0.04)',
                      paddingTop: '14px',
                      marginBottom: '16px',
                      animation: 'fadeIn 0.3s ease'
                    }}>
                      <h4 style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.5px', marginBottom: '8px' }}>
                        What is included in package
                      </h4>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {highlights.map((hl, i) => (
                          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '11px', color: 'var(--text-secondary)' }}>
                            <span style={{ color: '#f5a623', marginTop: '2px' }}>
                              <Check size={11} strokeWidth={3} />
                            </span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Footer Controls */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid rgba(255, 255, 255, 0.04)',
                    paddingTop: '12px',
                    marginTop: 'auto'
                  }}>
                    <button
                      onClick={() => setExpandedServiceId(isExpanded ? null : svc._id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        fontSize: '11px',
                        cursor: 'pointer',
                        textDecoration: 'underline'
                      }}
                    >
                      {isExpanded ? 'Hide Specs' : 'View Specs'}
                    </button>

                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        {svc.duration}
                      </span>
                      <button
                        onClick={() => onBookService(svc._id)}
                        className="btn-primary"
                        style={{
                          padding: '6px 14px',
                          borderRadius: '6px',
                          fontSize: '11px',
                          height: '28px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        Book Now <ArrowRight size={10} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Services;
