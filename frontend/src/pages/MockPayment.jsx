import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { Wallet, ShieldCheck, ArrowLeft } from 'lucide-react';

export default function MockPayment() {
  const { bookingId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const booking = location.state?.booking;

  if (!booking) return <div className="glass-panel">Invalid session</div>;

  const handlePay = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/payments/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ booking_id: bookingId })
      });
      const data = await response.json();
      navigate(`/pass/${bookingId}`, { state: { payment: data, booking } });
    } catch (err) {
      console.error(err);
      alert('Payment failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-4">
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ArrowLeft size={20} /> Cancel
        </button>
        <h2 className="gradient-text">Payment</h2>
      </div>

      <div className="glass-panel mb-4" style={{ textAlign: 'center' }}>
        <div className="text-muted mb-2">Amount to Pay</div>
        <div style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '24px' }}>₹{booking.total_amount}</div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--success-color)', marginBottom: '8px' }}>
          <ShieldCheck size={18} /> Secure NCMC Mock Payment
        </div>
      </div>

      <div className="glass-panel mb-4">
        <h3 className="mb-4">Payment Method</h3>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--accent-primary)', borderRadius: '12px', cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Wallet size={24} style={{ color: 'var(--accent-primary)' }} />
            <div>
              <div style={{ fontWeight: 600 }}>RideFlow Wallet</div>
              <div className="text-sm text-muted">Balance: ₹1,250</div>
            </div>
          </div>
          <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'var(--accent-primary)' }}></div>
        </div>
      </div>

      <button className="btn-primary" onClick={handlePay} disabled={loading}>
        {loading ? 'Processing...' : `Pay ₹${booking.total_amount}`}
      </button>
    </div>
  );
}
