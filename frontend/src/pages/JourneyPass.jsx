import React from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, QrCode, Navigation } from 'lucide-react';

export default function JourneyPass() {
  const { bookingId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const payment = location.state?.payment;
  const booking = location.state?.booking;

  if (!payment || !booking) return <div className="glass-panel">Invalid pass session</div>;

  return (
    <div className="animate-fade-in">
      <div className="glass-panel text-center mb-4" style={{ background: 'linear-gradient(180deg, rgba(16,185,129,0.1) 0%, rgba(26,29,36,0.6) 100%)', border: '1px solid rgba(16,185,129,0.2)' }}>
        <CheckCircle size={48} style={{ color: 'var(--success-color)', margin: '0 auto 16px' }} />
        <h2>Payment Successful!</h2>
        <p className="text-muted mt-2">Pass ID: {payment.journey_pass_id}</p>
      </div>

      <div className="glass-panel mb-4 text-center">
        <h3 className="mb-2">Universal Journey Pass</h3>
        <p className="text-sm text-muted mb-4">Scan this at any Metro/Bus terminal</p>
        
        <div className="qr-placeholder">
          <QrCode size={120} style={{ color: '#000' }} />
        </div>

        <div style={{ textAlign: 'left', marginTop: '24px' }}>
          <h4 className="mb-2">Active Tickets:</h4>
          {booking.tickets.map(t => (
            <div key={t.ticket_id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <span>{t.mode}</span>
              <span style={{ fontFamily: 'monospace', color: 'var(--accent-primary)' }}>{t.ticket_id}</span>
            </div>
          ))}
        </div>
      </div>

      <button className="btn-primary" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }} onClick={() => navigate(`/tracking/${bookingId}`)}>
        <Navigation size={20} /> Start Live Tracking
      </button>
    </div>
  );
}
