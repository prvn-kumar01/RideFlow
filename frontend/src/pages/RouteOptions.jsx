import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Clock, IndianRupee, Leaf, Shield, Footprints, ArrowLeft } from 'lucide-react';

export default function RouteOptions() {
  const location = useLocation();
  const navigate = useNavigate();
  const routes = location.state?.routes || [];
  const preference = location.state?.preference || 'Balanced';

  if (!routes.length) {
    return (
      <div className="glass-panel text-center">
        <h2>No Routes Found</h2>
        <button className="btn-primary mt-4" onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-4">
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ArrowLeft size={20} /> Back
        </button>
        <h2 className="gradient-text">Route Options</h2>
      </div>

      <p className="text-muted mb-4">Showing best routes optimized for <strong>{preference}</strong></p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {routes.map(route => (
          <div 
            key={route.id} 
            className="glass-panel route-card"
            onClick={() => navigate(`/routes/${route.id}`)}
          >
            <div className="route-header">
              <h3 style={{ fontSize: '18px' }}>{route.summary}</h3>
              <div style={{ display: 'flex', gap: '8px' }}>
                {route.recommended && <span className="badge badge-recommended">★ Recommended</span>}
                {route.carbon_footprint < 2.0 && <span className="badge badge-eco"><Leaf size={12} /> Eco</span>}
              </div>
            </div>

            <div className="route-metrics">
              <span className="badge" style={{ background: 'rgba(255,255,255,0.05)' }}><Clock size={14} /> {route.total_duration} min</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.05)' }}><IndianRupee size={14} /> {route.total_fare}</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.05)' }}><Footprints size={14} /> {route.total_walking} km walk</span>
            </div>

            <div className="flex-between mt-4 text-sm text-muted">
              <span>{route.transfers} Transfers</span>
              <span style={{ display: 'flex', gap: '8px' }}>
                <span title="Safety Score"><Shield size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> {route.safety}/10</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
