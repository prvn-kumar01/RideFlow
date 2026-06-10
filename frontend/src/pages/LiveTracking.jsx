import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Map, MapPin, Activity, Home } from 'lucide-react';

export default function LiveTracking() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [updates, setUpdates] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchUpdates = async () => {
      try {
        const response = await fetch(`http://localhost:8000/journey/${bookingId}/updates`);
        const data = await response.json();
        setUpdates(data.updates);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUpdates();
  }, [bookingId]);

  useEffect(() => {
    if (updates.length > 0 && currentIndex < updates.length - 1) {
      const nextUpdate = updates[currentIndex + 1];
      const timeToWait = (nextUpdate.time_offset_secs - updates[currentIndex].time_offset_secs) * 1000;
      
      const timer = setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
      }, timeToWait);
      
      return () => clearTimeout(timer);
    }
  }, [currentIndex, updates]);

  const currentUpdate = updates[currentIndex];

  if (!updates.length) return <div className="glass-panel">Connecting to live feed...</div>;

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-4">
        <h2 className="gradient-text" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={24} /> Live Tracker
        </h2>
        <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <Home size={20} />
        </button>
      </div>

      <div className="glass-panel mb-4" style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.2)', position: 'relative', overflow: 'hidden' }}>
        <Map size={48} style={{ opacity: 0.2 }} />
        <div style={{ position: 'absolute', background: 'var(--accent-primary)', width: '12px', height: '12px', borderRadius: '50%', boxShadow: '0 0 0 4px rgba(99, 102, 241, 0.3)', animation: 'pulse 2s infinite' }} />
      </div>

      <div className="glass-panel">
        <h3 className="mb-4">Current Status</h3>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
          <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>
            <MapPin size={24} style={{ color: currentUpdate?.status === 'Completed' ? 'var(--success-color)' : 'var(--accent-primary)' }} />
          </div>
          <div>
            <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>
              {currentUpdate?.message}
            </div>
            <div className="text-sm text-muted">
              Status: <span style={{ color: currentUpdate?.status === 'Completed' ? 'var(--success-color)' : 'var(--warning-color)' }}>{currentUpdate?.status}</span>
            </div>
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.7); }
          70% { transform: scale(1.1); box-shadow: 0 0 0 10px rgba(99, 102, 241, 0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(99, 102, 241, 0); }
        }
      `}} />
    </div>
  );
}
