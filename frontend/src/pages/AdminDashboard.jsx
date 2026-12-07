import React, { useState, useEffect } from 'react';
import { Shield, Settings, DollarSign, Clock, Activity, Calendar, FileText, Plus, Trash2, Edit3, AlertCircle } from 'lucide-react';
import { api } from '../utils/api';

const AdminDashboard = ({ user }) => {
  // Stats
  const [stats, setStats] = useState({
    totalRevenue: 0,
    pendingCount: 0,
    activeQueueCount: 0,
    completedCount: 0,
    totalBookings: 0,
    servicePopularity: {}
  });

  // Bookings & Catalog lists
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // States for loaders/error
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  // Active Managing Booking
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [newAdminNotes, setNewAdminNotes] = useState('');
  const [newPrice, setNewPrice] = useState(0);

  // Active Catalog CRUD details
  const [showAddService, setShowAddService] = useState(false);
  const [svcName, setSvcName] = useState('');
  const [svcDesc, setSvcDesc] = useState('');
  const [svcCat, setSvcCat] = useState('Maintenance');
  const [svcPrice, setSvcPrice] = useState('');
  const [svcDur, setSvcDur] = useState('1-2 Hours');

  const filteredBookings = bookings.filter(b => {
    const matchesStatus = statusFilter === 'All' || b.status.toLowerCase() === statusFilter.toLowerCase();
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = 
      b.bookingId.toLowerCase().includes(searchLower) ||
      (b.customerName || '').toLowerCase().includes(searchLower) ||
      (b.customerPhone || '').toLowerCase().includes(searchLower) ||
      (b.vehicle.make || '').toLowerCase().includes(searchLower) ||
      (b.vehicle.model || '').toLowerCase().includes(searchLower) ||
      (b.vehicle.licensePlate || '').toLowerCase().includes(searchLower);
    return matchesStatus && matchesSearch;
  });

  const loadDashboardData = async () => {
    setLoading(true);
    setError('');
    try {
      const bookingsData = await api.bookings.getAll();
      const servicesData = await api.services.getAll();
      const statsData = await api.bookings.getStats();

      setBookings(bookingsData);
      setServices(servicesData);
      setStats(statsData);
    } catch (err) {
      setError('Failed to query administrative databases.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleOpenManager = (booking) => {
    setSelectedBooking(booking);
    setNewStatus(booking.status);
    setNewAdminNotes(booking.adminNotes || '');
    setNewPrice(booking.totalPrice);
  };

  const handleUpdateBooking = async (e) => {
    e.preventDefault();
    if (!selectedBooking) return;

    setActionLoading(true);
    setError('');

    try {
      await api.bookings.update(selectedBooking._id, {
        status: newStatus,
        adminNotes: newAdminNotes,
        totalPrice: Number(newPrice)
      });
      setSelectedBooking(null);
      await loadDashboardData();
    } catch (err) {
      setError(err.message || 'Failed to update booking status.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreateService = async (e) => {
    e.preventDefault();
    if (!svcName || !svcDesc || !svcPrice) return;

    setActionLoading(true);
    setError('');

    try {
      await api.services.create({
        name: svcName,
        description: svcDesc,
        category: svcCat,
        price: Number(svcPrice),
        duration: svcDur
      });

      // Reset fields
      setSvcName('');
      setSvcDesc('');
      setSvcCat('Maintenance');
      setSvcPrice('');
      setSvcDur('1-2 Hours');
      setShowAddService(false);

      await loadDashboardData();
    } catch (err) {
      setError(err.message || 'Failed to register catalog service.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteService = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service package? This will modify catalog options.')) return;
    
    setActionLoading(true);
    setError('');

    try {
      await api.services.delete(id);
      await loadDashboardData();
    } catch (err) {
      setError(err.message || 'Failed to delete catalog service.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 80px 24px' }}>
      
      {/* Admin header */}
      <div className="glass-panel" style={{
        padding: '24px 30px',
        marginBottom: '32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        border: '1px solid rgba(255, 95, 0, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 95, 0, 0.08)',
            border: '2px solid var(--accent-orange)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-orange)'
          }}>
            <Shield size={24} />
          </div>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: '800' }}>Admin Control Center</h1>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Welcome back, <strong>{user.name}</strong>. Live workspace telemetry active.
            </p>
          </div>
        </div>

        <button onClick={loadDashboardData} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '13px', borderRadius: '8px' }}>
          Refresh Database
        </button>
      </div>

      {error && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '12px 16px',
          backgroundColor: 'rgba(255, 95, 0, 0.08)',
          border: '1px solid var(--accent-orange)',
          borderRadius: '8px',
          color: 'var(--accent-orange)',
          fontSize: '13px',
          marginBottom: '24px'
        }}>
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Compiling dashboard statistics...</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
          
          {/* 1. KEY METRICS ROW */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px'
          }}>
            {/* Metric 1 */}
            <div className="glass-panel" style={{ padding: '20px', borderLeft: '3px solid var(--accent-green)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', fontWeight: '600' }}>Total Revenue</span>
                <DollarSign size={16} color="var(--accent-green)" />
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: '800', marginTop: '8px', fontFamily: 'Space Grotesk' }}>
                ${stats.totalRevenue}
              </h3>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>From completed jobs</div>
            </div>

            {/* Metric 2 */}
            <div className="glass-panel" style={{ padding: '20px', borderLeft: '3px solid var(--accent-cyan)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', fontWeight: '600' }}>Active workshop queue</span>
                <Activity size={16} color="var(--accent-cyan)" />
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: '800', marginTop: '8px', fontFamily: 'Space Grotesk' }}>
                {stats.activeQueueCount}
              </h3>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>Vehicles inside garage</div>
            </div>

            {/* Metric 3 */}
            <div className="glass-panel" style={{ padding: '20px', borderLeft: '3px solid var(--accent-orange)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', fontWeight: '600' }}>Pending Approval</span>
                <Clock size={16} color="var(--accent-orange)" />
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: '800', marginTop: '8px', fontFamily: 'Space Grotesk' }}>
                {stats.pendingCount}
              </h3>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>New booking requests</div>
            </div>

            {/* Metric 4 */}
            <div className="glass-panel" style={{ padding: '20px', borderLeft: '3px solid var(--accent-purple)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', fontWeight: '600' }}>Total bookings</span>
                <Calendar size={16} color="var(--accent-purple)" />
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: '800', marginTop: '8px', fontFamily: 'Space Grotesk' }}>
                {stats.totalBookings}
              </h3>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>All-time orders file</div>
            </div>
          </div>

          {/* 2. ACTIVE BOOKINGS LIST */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '16px', borderBottom: '1px solid var(--bg-tertiary)', paddingBottom: '8px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '800', margin: 0 }} className="gradient-text-cyan">
                Manage Garage Booking Queue ({bookings.length})
              </h2>

              {/* Search & Filter Controls */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="glass-input"
                  style={{ width: '150px', padding: '6px 12px', fontSize: '12px', height: '32px' }}
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Inspection">Inspection</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Testing">Testing</option>
                  <option value="Ready">Ready</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                <input
                  type="text"
                  placeholder="Search bookings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="glass-input"
                  style={{ width: '200px', padding: '6px 12px', fontSize: '12px', height: '32px' }}
                />
              </div>
            </div>

            {bookings.length === 0 ? (
              <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>No client bookings on file in system.</p>
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>No bookings matches the search filters.</p>
              </div>
            ) : (
              <div className="glass-panel" style={{ overflowX: 'auto', border: '1px solid rgba(255, 255, 255, 0.03)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '900px' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--bg-tertiary)', color: 'var(--text-muted)', fontSize: '11px', textTransform: 'uppercase' }}>
                      <th style={{ padding: '14px 20px' }}>Tracking Code</th>
                      <th style={{ padding: '14px 20px' }}>Vehicle Config</th>
                      <th style={{ padding: '14px 20px' }}>Client Info</th>
                      <th style={{ padding: '14px 20px' }}>Services Required</th>
                      <th style={{ padding: '14px 20px' }}>Date & Slot</th>
                      <th style={{ padding: '14px 20px' }}>Amount</th>
                      <th style={{ padding: '14px 20px' }}>Status</th>
                      <th style={{ padding: '14px 20px', textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBookings.map(b => (
                      <tr key={b._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', fontSize: '12px', transition: 'var(--transition-smooth)' }}>
                        <td style={{ padding: '14px 20px', fontFamily: 'Space Grotesk', fontWeight: '600', color: 'var(--accent-cyan)' }}>
                          {b.bookingId}
                        </td>
                        <td style={{ padding: '14px 20px' }}>
                          <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{b.vehicle.make} {b.vehicle.model}</div>
                          <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>{b.vehicle.year} • {b.vehicle.licensePlate}</div>
                        </td>
                        <td style={{ padding: '14px 20px' }}>
                          <div style={{ fontWeight: '500' }}>{b.customerName}</div>
                          <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>{b.customerPhone}</div>
                        </td>
                        <td style={{ padding: '14px 20px', maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {b.serviceNames ? b.serviceNames.join(', ') : 'None'}
                        </td>
                        <td style={{ padding: '14px 20px' }}>
                          <div>{b.bookingDate}</div>
                          <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>{b.bookingTime}</div>
                        </td>
                        <td style={{ padding: '14px 20px', fontWeight: '700', color: 'var(--text-primary)' }}>
                          ${b.totalPrice}
                        </td>
                        <td style={{ padding: '14px 20px' }}>
                          <span style={{
                            fontSize: '9px',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            backgroundColor: 
                              b.status === 'Completed' ? 'rgba(0, 230, 118, 0.08)' :
                              b.status === 'Pending' ? 'rgba(255, 95, 0, 0.08)' :
                              b.status === 'Cancelled' ? 'rgba(255,255,255,0.05)' :
                              'rgba(0, 242, 254, 0.08)',
                            color: 
                              b.status === 'Completed' ? 'var(--accent-green)' :
                              b.status === 'Pending' ? 'var(--accent-orange)' :
                              b.status === 'Cancelled' ? 'var(--text-muted)' :
                              'var(--accent-cyan)',
                            fontWeight: '600',
                            border: '1px solid rgba(255,255,255,0.04)'
                          }}>
                            {b.status}
                          </span>
                        </td>
                        <td style={{ padding: '14px 20px', textAlign: 'right' }}>
                          <button 
                            onClick={() => handleOpenManager(b)}
                            className="btn-primary" 
                            style={{ padding: '5px 12px', fontSize: '11px', borderRadius: '6px' }}
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* 3. CATALOG SERVICES CRUD MANAGER */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--bg-tertiary)', paddingBottom: '8px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '800' }} className="gradient-text-purple">
                Service Catalog Manager ({services.length})
              </h2>
              <button 
                onClick={() => setShowAddService(!showAddService)}
                className="btn-primary" 
                style={{ padding: '6px 14px', fontSize: '12px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Plus size={14} /> Add New Package
              </button>
            </div>

            {/* Add Service form */}
            {showAddService && (
              <form onSubmit={handleCreateService} className="glass-panel" style={{
                padding: '24px',
                marginBottom: '24px',
                border: '1px solid rgba(112, 0, 255, 0.2)',
                backgroundColor: 'rgba(22, 28, 36, 0.3)'
              }}>
                <h3 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '16px', textTransform: 'uppercase' }}>New Service Specifications</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label className="glass-label" style={{ fontSize: '10px' }}>Service Name</label>
                    <input 
                      type="text" 
                      className="glass-input" 
                      placeholder="e.g. Tire rotation"
                      value={svcName}
                      onChange={(e) => setSvcName(e.target.value)}
                      required
                      style={{ padding: '10px' }}
                    />
                  </div>
                  <div>
                    <label className="glass-label" style={{ fontSize: '10px' }}>Category</label>
                    <select 
                      className="glass-input" 
                      value={svcCat}
                      onChange={(e) => setSvcCat(e.target.value)}
                      style={{ padding: '10px', height: '41px' }}
                    >
                      <option value="Maintenance">Maintenance</option>
                      <option value="Diagnostics">Diagnostics</option>
                      <option value="Repairs">Repairs</option>
                      <option value="Detailing">Detailing</option>
                    </select>
                  </div>
                  <div>
                    <label className="glass-label" style={{ fontSize: '10px' }}>Standard Cost ($)</label>
                    <input 
                      type="number" 
                      className="glass-input" 
                      placeholder="e.g. 80"
                      value={svcPrice}
                      onChange={(e) => setSvcPrice(e.target.value)}
                      required
                      style={{ padding: '10px' }}
                    />
                  </div>
                  <div>
                    <label className="glass-label" style={{ fontSize: '10px' }}>Estimated Time</label>
                    <input 
                      type="text" 
                      className="glass-input" 
                      placeholder="e.g. 45 Mins"
                      value={svcDur}
                      onChange={(e) => setSvcDur(e.target.value)}
                      required
                      style={{ padding: '10px' }}
                    />
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <label className="glass-label" style={{ fontSize: '10px' }}>Full Description</label>
                    <input 
                      type="text" 
                      className="glass-input" 
                      placeholder="Enter description of what is included in package..."
                      value={svcDesc}
                      onChange={(e) => setSvcDesc(e.target.value)}
                      required
                      style={{ padding: '10px' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  <button 
                    type="button" 
                    onClick={() => setShowAddService(false)}
                    className="btn-secondary" 
                    style={{ padding: '6px 14px', fontSize: '11px', borderRadius: '6px' }}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn-primary" 
                    style={{ padding: '6px 16px', fontSize: '11px', borderRadius: '6px' }}
                    disabled={actionLoading}
                  >
                    Register Package
                  </button>
                </div>
              </form>
            )}

            {/* Catalog Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '16px'
            }}>
              {services.map(svc => (
                <div key={svc._id} className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '140px' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
                      <span style={{ color: 'var(--accent-purple)', fontWeight: '600' }}>{svc.category}</span>
                      <strong style={{ fontSize: '14px', fontFamily: 'Space Grotesk' }}>${svc.price}</strong>
                    </div>
                    <h4 style={{ fontSize: '13px', fontWeight: '700', marginTop: '6px', color: 'var(--text-primary)' }}>{svc.name}</h4>
                    <p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginTop: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {svc.description}
                    </p>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--bg-tertiary)', paddingTop: '10px', marginTop: '10px' }}>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Duration: {svc.duration}</span>
                    <button 
                      onClick={() => handleDeleteService(svc._id)}
                      style={{ background: 'none', border: 'none', color: 'var(--accent-orange)', cursor: 'pointer' }}
                      title="Remove Service"
                      disabled={actionLoading}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* MODAL: MANAGE INDIVIDUAL BOOKING DETAILS */}
      {selectedBooking && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(4, 6, 8, 0.8)',
          backdropFilter: 'blur(5px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '1000'
        }}>
          <div className="glass-panel" style={{
            width: '90%',
            maxWidth: '520px',
            padding: '30px',
            border: '1px solid var(--accent-cyan)',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '16px' }} className="gradient-text-cyan">
              Manage Vehicle Ticket: {selectedBooking.bookingId}
            </h3>

            <form onSubmit={handleUpdateBooking} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label className="glass-label" style={{ fontSize: '10px' }}>Vehicle Reference</label>
                <div style={{ fontSize: '13px', fontWeight: '600' }}>
                  {selectedBooking.vehicle.year} {selectedBooking.vehicle.make} {selectedBooking.vehicle.model} ({selectedBooking.vehicle.licensePlate})
                </div>
              </div>

              <div>
                <label className="glass-label" style={{ fontSize: '10px' }}>Customer Contact</label>
                <div style={{ fontSize: '12px' }}>
                  {selectedBooking.customerName} | Phone: {selectedBooking.customerPhone}
                </div>
              </div>

              <div>
                <label className="glass-label" style={{ fontSize: '10px' }}>Active Servicing Stage</label>
                <select 
                  className="glass-input" 
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  style={{ padding: '10px', height: '41px' }}
                >
                  <option value="Pending">Pending Approval</option>
                  <option value="Confirmed">Confirmed (Scheduled)</option>
                  <option value="Inspection">Inspection (Under Diagnosis)</option>
                  <option value="In Progress">In Progress (Mechanical Work)</option>
                  <option value="Testing">Testing (Quality Checks)</option>
                  <option value="Ready">Ready (For Pickup)</option>
                  <option value="Completed">Completed (Settled)</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="glass-label" style={{ fontSize: '10px' }}>Adjust Invoice Pricing ($)</label>
                <input 
                  type="number" 
                  className="glass-input" 
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  style={{ padding: '10px' }}
                  required
                />
              </div>

              <div>
                <label className="glass-label" style={{ fontSize: '10px' }}>Technician Progress Remarks</label>
                <textarea 
                  className="glass-input" 
                  style={{ minHeight: '80px', padding: '10px', resize: 'vertical' }}
                  placeholder="Describe status changes, diagnostics findings, parts replacement, etc..."
                  value={newAdminNotes}
                  onChange={(e) => setNewAdminNotes(e.target.value)}
                />
                <p style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  This text will show directly in the client's progress log checklist.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '10px' }}>
                <button 
                  type="button" 
                  onClick={() => setSelectedBooking(null)}
                  className="btn-secondary" 
                  style={{ padding: '8px 16px', fontSize: '12px', borderRadius: '8px' }}
                >
                  Discard
                </button>
                <button 
                  type="submit" 
                  className="btn-primary" 
                  style={{ padding: '8px 18px', fontSize: '12px', borderRadius: '8px' }}
                  disabled={actionLoading}
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
