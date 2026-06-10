import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, IndianRupee, Info } from 'lucide-react';

export default function RouteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [resDetails, resExplanation] = await Promise.all([
          fetch(`http://localhost:8000/routes/${id}`),
          fetch(`http://localhost:8000/routes/${id}/explanation`)
        ]);
        const detailsData = await resDetails.json();
        const explData = await resExplanation.json();
        setData(detailsData);
        setExplanation(explData.explanation);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) return <div className="glass-panel text-center">Loading details...</div>;
  if (!data) return <div className="glass-panel text-center">Route not found</div>;

  const handleBook = () => {
    navigate(`/booking/${id}`, { state: { routeData: data } });
  };

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-4">
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ArrowLeft size={20} /> Back
        </button>
        <h2 className="gradient-text">Journey Details</h2>
      </div>

      <div className="glass-panel mb-4" style={{ borderLeft: '4px solid var(--accent-primary)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          <Info size={24} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
          <div>
            <h4 style={{ marginBottom: '4px' }}>Why we recommend this route:</h4>
            <p className="text-sm text-muted">{explanation}</p>
          </div>
        </div>
      </div>

      <div className="glass-panel mb-4">
        <h3 className="mb-4">Journey Timeline</h3>
        <div className="timeline">
          {data.timeline.map((leg, idx) => (
            <div key={leg.id} className="timeline-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <strong>{leg.mode}</strong>
                <span className="text-sm text-muted">{leg.duration} min</span>
              </div>
              <div className="text-sm text-muted mb-2">
                {leg.from_stop} &rarr; {leg.to_stop}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span className="badge" style={{ background: 'rgba(255,255,255,0.05)' }}><IndianRupee size={12} /> {leg.fare}</span>
                {leg.walking_distance > 0 && <span className="badge" style={{ background: 'rgba(255,255,255,0.05)' }}>Walk {leg.walking_distance}km</span>}
              </div>
            </div>
          ))}
          <div className="timeline-item" style={{ paddingBottom: 0 }}>
            <strong>Destination Reached</strong>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div className="text-sm text-muted">Total Fare</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>₹{data.route.total_fare}</div>
        </div>
        <button className="btn-primary" style={{ width: 'auto', padding: '12px 24px' }} onClick={handleBook}>
          Book This Journey
        </button>
      </div>
    </div>
  );
}
