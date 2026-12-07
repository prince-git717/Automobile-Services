import React, { useRef, useEffect } from 'react';
import { Clock, CheckSquare, Clipboard, Wrench, ShieldCheck, Sparkles, Check } from 'lucide-react';
import { gsap } from '../hooks/useGsap';

const STATUS_STEPS = [
  { status: 'Pending', label: 'Requested', icon: Clock, desc: 'Scheduling requested' },
  { status: 'Confirmed', label: 'Scheduled', icon: CheckSquare, desc: 'Booking confirmed' },
  { status: 'Inspection', label: 'Inspecting', icon: Clipboard, desc: 'Technician diagnostic check' },
  { status: 'In Progress', label: 'In Progress', icon: Wrench, desc: 'Service repair work active' },
  { status: 'Testing', label: 'Testing', icon: ShieldCheck, desc: 'Quality control & verify' },
  { status: 'Ready', label: 'Ready', icon: Sparkles, desc: 'Ready for car collection' },
  { status: 'Completed', label: 'Retrieved', icon: Check, desc: 'Billing paid & completed' }
];

const StatusTimeline = ({ currentStatus = 'Pending', statusHistory = [] }) => {
  const safeStatus = currentStatus || 'Pending';
  const currentIdx = STATUS_STEPS.findIndex(step => step.status.toLowerCase() === safeStatus.toLowerCase());
  const timelineRef = useRef(null);
  const progressLineRef = useRef(null);
  const logRef = useRef(null);

  // Timeline node cascade + progress line draw
  useEffect(() => {
    if (!timelineRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // Draw progress line from left to right
      if (progressLineRef.current) {
        const targetWidth = currentIdx === -1 ? 0 : (currentIdx / (STATUS_STEPS.length - 1)) * 90;
        tl.fromTo(progressLineRef.current,
          { width: '0%' },
          { width: `${targetWidth}%`, duration: 1.2, ease: 'power2.inOut' }
        );
      }

      // Nodes cascade in sequentially
      const nodes = timelineRef.current.querySelectorAll('.timeline-node');
      nodes.forEach((node, idx) => {
        const nodeDelay = idx * 0.12;
        tl.fromTo(node,
          { opacity: 0, scale: 0, y: 10 },
          { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'back.out(2)' },
          nodeDelay // absolute position within timeline
        );
      });

      // Labels fade in after nodes
      const labels = timelineRef.current.querySelectorAll('.timeline-label');
      tl.fromTo(labels,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.06, ease: 'power2.out' },
        '-=0.8'
      );

      // Active node continuous pulse
      const activeNode = timelineRef.current.querySelector('.timeline-node-active');
      if (activeNode) {
        gsap.to(activeNode, {
          scale: 1.1,
          duration: 1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 1.5
        });
      }
    }, timelineRef);

    return () => ctx.revert();
  }, [currentStatus]);

  // Activity log entries stagger
  useEffect(() => {
    if (!logRef.current || statusHistory.length === 0) return;

    const ctx = gsap.context(() => {
      const entries = logRef.current.querySelectorAll('.log-entry');
      gsap.fromTo(entries,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.08, delay: 0.5, ease: 'power2.out' }
      );
    }, logRef);

    return () => ctx.revert();
  }, [statusHistory]);

  return (
    <div style={{ padding: '16px 0' }}>
      {/* Progress Timeline Flow Row */}
      <div ref={timelineRef} style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        width: '100%',
        marginBottom: '32px',
        overflowX: 'auto',
        padding: '12px 4px'
      }}>
        {/* Gray Connector Line */}
        <div style={{
          position: 'absolute',
          top: '35px',
          left: '5%',
          right: '5%',
          height: '2px',
          background: 'var(--bg-tertiary)',
          zIndex: '1'
        }} />

        {/* Dynamic Glowing Progress Line */}
        <div ref={progressLineRef} style={{
          position: 'absolute',
          top: '35px',
          left: '5%',
          width: '0%',
          height: '2px',
          background: 'linear-gradient(90deg, var(--accent-cyan) 0%, var(--accent-purple) 100%)',
          boxShadow: '0 0 10px var(--accent-cyan-glow)',
          zIndex: '2'
        }} />

        {STATUS_STEPS.map((step, idx) => {
          const IconComponent = step.icon;
          const isCompleted = idx < currentIdx;
          const isActive = idx === currentIdx;

          let iconColor = 'var(--text-muted)';
          let bgColor = 'var(--bg-tertiary)';
          let borderColor = 'var(--border-color)';

          if (isActive) {
            iconColor = '#080a0f';
            bgColor = 'var(--accent-cyan)';
            borderColor = 'var(--accent-cyan)';
          } else if (isCompleted) {
            iconColor = 'var(--accent-cyan)';
            bgColor = 'rgba(0, 242, 254, 0.08)';
            borderColor = 'var(--accent-cyan)';
          }

          return (
            <div 
              key={step.status} 
              style={{
                position: 'relative',
                zIndex: '3',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minWidth: '100px',
                textAlign: 'center'
              }}
            >
              {/* Outer node circle */}
              <div 
                className={`timeline-node ${isActive ? 'timeline-node-active' : ''}`}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: bgColor,
                  border: `2px solid ${borderColor}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: isActive ? '0 0 12px var(--accent-cyan)' : 'none',
                  marginBottom: '10px'
                }}
              >
                <IconComponent size={18} color={iconColor} strokeWidth={isActive ? 2.5 : 2} />
              </div>

              {/* Step Labels */}
              <span className="timeline-label" style={{
                fontSize: '12px',
                fontWeight: isActive ? '700' : '500',
                color: isActive ? 'var(--text-primary)' : isCompleted ? 'var(--text-secondary)' : 'var(--text-muted)'
              }}>
                {step.label}
              </span>
              
              <span className="timeline-label" style={{
                fontSize: '9px',
                color: 'var(--text-muted)',
                marginTop: '1px',
                maxWidth: '85px',
                lineHeight: '1.2'
              }}>
                {step.desc}
              </span>
            </div>
          );
        })}
      </div>

      {/* Activity Timeline List */}
      {statusHistory.length > 0 && (
        <div ref={logRef} className="glass-panel" style={{ padding: '20px', border: '1px solid rgba(255, 255, 255, 0.04)' }}>
          <h4 style={{ 
            fontSize: '13px', 
            textTransform: 'uppercase', 
            letterSpacing: '1px', 
            color: 'var(--text-secondary)',
            marginBottom: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <Clock size={13} color="var(--accent-cyan)" /> Service Progress log
          </h4>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {statusHistory.map((log, index) => {
              if (!log) return null;
              const logStatus = log.status || 'Pending';
              const dateObj = log.timestamp ? new Date(log.timestamp) : new Date();
              const formattedDate = dateObj.toLocaleDateString(undefined, { 
                month: 'short', 
                day: 'numeric'
              });
              const formattedTime = dateObj.toLocaleTimeString(undefined, {
                hour: '2-digit',
                minute: '2-digit'
              });

              return (
                <div 
                  key={index} 
                  className="log-entry"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    position: 'relative',
                    paddingBottom: index !== statusHistory.length - 1 ? '12px' : '0'
                  }}
                >
                  {/* Vertical lines connecting logs */}
                  {index !== statusHistory.length - 1 && (
                    <div style={{
                      position: 'absolute',
                      left: '4px',
                      top: '16px',
                      bottom: '0',
                      width: '1px',
                      background: 'rgba(255, 255, 255, 0.06)'
                    }} />
                  )}

                  <div style={{
                    width: '9px',
                    height: '9px',
                    borderRadius: '50%',
                    backgroundColor: index === statusHistory.length - 1 ? 'var(--accent-cyan)' : 'var(--bg-tertiary)',
                    border: index === statusHistory.length - 1 ? 'none' : '1px solid var(--text-muted)',
                    boxShadow: index === statusHistory.length - 1 ? '0 0 6px var(--accent-cyan)' : 'none',
                    marginTop: '4px',
                    zIndex: '2'
                  }} />

                  <div style={{ flex: 1, fontSize: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                      <span style={{ 
                        fontWeight: '600', 
                        color: index === statusHistory.length - 1 ? 'var(--text-primary)' : 'var(--text-secondary)' 
                      }}>
                        {logStatus}
                      </span>
                      <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                        {formattedDate} at {formattedTime}
                      </span>
                    </div>
                    {log.note && (
                      <p style={{ color: 'var(--text-secondary)', marginTop: '2px', fontStyle: 'italic', fontSize: '11px', lineHeight: '1.4' }}>
                        "{log.note}"
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusTimeline;
