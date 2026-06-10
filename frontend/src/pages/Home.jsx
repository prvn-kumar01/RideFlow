import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Navigation } from 'lucide-react';

export default function Home() {
  const [source, setSource] = useState('loc1');
  const [destination, setDestination] = useState('loc2');
  const [preference, setPreference] = useState('Balanced');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/routes/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source_id: source, destination_id: destination, preference })
      });
      const data = await response.json();
      // Pass the routes to the next page via state
      navigate('/routes', { state: { routes: data.routes, preference } });
    } catch (err) {
      console.error(err);
      alert('Failed to search routes. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="glass-panel" style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h1 className="gradient-text" style={{ fontSize: '32px', marginBottom: '8px' }}>RideFlow</h1>
        <p className="text-muted">Intelligent multi-modal journey planner</p>
      </div>

      <div className="glass-panel">
        <h2 style={{ marginBottom: '20px' }}>Plan Your Commute</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label className="text-sm text-muted" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <MapPin size={16} /> From
            </label>
            <select value={source} onChange={e => setSource(e.target.value)}>
              <option value="loc1">Central Railway Station (Majestic)</option>
              <option value="loc3">Kempegowda International Airport</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-muted" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Navigation size={16} /> To
            </label>
            <select value={destination} onChange={e => setDestination(e.target.value)}>
              <option value="loc2">Tech Park (Electronic City)</option>
              <option value="loc3">Kempegowda International Airport</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-muted" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              Preference
            </label>
            <select value={preference} onChange={e => setPreference(e.target.value)}>
              <option value="Balanced">Balanced</option>
              <option value="Fastest">Fastest</option>
              <option value="Cheapest">Cheapest</option>
              <option value="Least walking">Least walking</option>
              <option value="Fewest transfers">Fewest transfers</option>
              <option value="Eco-friendly">Eco-friendly</option>
            </select>
          </div>

          <button 
            className="btn-primary mt-4" 
            onClick={handleSearch}
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Find Routes'}
          </button>
        </div>
      </div>
    </div>
  );
}
