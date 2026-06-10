import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Ticket, IndianRupee } from 'lucide-react';

export default function BookingSummary() {
  const { routeId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const routeData = location.state?.routeData;

  if (!routeData) {
    return <div className="glass-panel">Invalid session. Please go back.</div>;
  }

  const handleProceed = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/bookings/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ route_id: routeId })
      });
      const data = await response.json();
      navigate(`/payment/${data.booking_id}`, { state: { booking: data } });
    } catch (err) {
      console.error(err);
      alert('Failed to create booking.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-4">
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ArrowLeft size={20} /> Back
        </button>
        <h2 className="gradient-text">Booking Summary</h2>
      </div>

      <div className="glass-panel mb-4">
        <h3 className="mb-4">Multi-Modal Tickets Included</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {routeData.timeline.map((leg) => {
            if (leg.fare === 0) return null; // Skip walking
            return (
              <div key={leg.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Ticket size={20} className="text-muted" />
                  <div>
                    <div style={{ fontWeight: 600 }}>{leg.mode} Pass</div>
                    <div className="text-sm text-muted">{leg.from_stop} &rarr; {leg.to_stop}</div>
                  </div>
                </div>
                <div style={{ fontWeight: 600 }}>₹{leg.fare}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="glass-panel">
        <div className="flex-between mb-4">
          <span className="text-muted">Total Amount</span>
          <span style={{ fontSize: '24px', fontWeight: 'bold' }}>₹{routeData.route.total_fare}</span>
        </div>
        <button className="btn-primary" onClick={handleProceed} disabled={loading}>
          {loading ? 'Processing...' : 'Proceed to Payment'}
        </button>
      </div>
    </div>
  );
}
