import React, { useState, useEffect } from 'react';
import MapView from './components/MapView';
import FilterBar from './components/FilterBar';
import CafeDrawer from './components/CafeDrawer';
import Header from './components/Header';
import HomePage from './components/HomePage';
import SavedPage from './components/SavedPage';
import './App.css';

const getSessionId = () => {
  let id = localStorage.getItem('matcha_session');
  if (!id) {
    id = 'session_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('matcha_session', id);
  }
  return id;
};

function App() {
  const [page, setPage] = useState('home'); // 'home' or 'map' or 'saved'
  const [cafes, setCafes] = useState([]);
  const [selectedCafe, setSelectedCafe] = useState(null);
  const [savedCafeIds, setSavedCafeIds] = useState(new Set());
  const [filters, setFilters] = useState({
    region: '', oat_milk: false, wifi: false, seating: false, matcha_grade: ''
  });
  const [loading, setLoading] = useState(true);
  const sessionId = getSessionId();
  const [savedCafes, setSavedCafes] = useState([]);

  useEffect(() => { fetchCafes(); fetchSaved(); }, []);
  useEffect(() => { fetchCafes(); }, [filters]);

  const fetchCafes = async () => {
    const params = new URLSearchParams();
    if (filters.region) params.append('region', filters.region);
    if (filters.oat_milk) params.append('oat_milk', 'true');
    if (filters.wifi) params.append('wifi', 'true');
    if (filters.seating) params.append('seating', 'true');
    if (filters.matcha_grade) params.append('matcha_grade', filters.matcha_grade);
    const res = await fetch(`http://localhost:3001/api/cafes?${params}`);
    const data = await res.json();
    setCafes(data);
    setLoading(false);
  };

  const fetchSaved = async () => {
    const res = await fetch(`http://localhost:3001/api/cafes/saved/${sessionId}`);
    const data = await res.json();
    setSavedCafes(data);
    setSavedCafeIds(new Set(data.map(c => c.id)));
  };

  const handleSave = async (cafeId) => {
  const res = await fetch(`http://localhost:3001/api/cafes/${cafeId}/save`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session_id: sessionId })
  });
  const data = await res.json();
  setSavedCafeIds(prev => {
    const next = new Set(prev);
    data.saved ? next.add(cafeId) : next.delete(cafeId);
    return next;
  });
  await fetchSaved(); // add this line
};

  return (
    <div className="app">
      <Header 
        page={page} 
        onGoToMap={() => setPage('map')} 
        onGoHome={() => setPage('home')}
        onGoToSaved={() => setPage('saved')}
      />

      {page === 'home' ? (
        <HomePage onGoToMap={() => setPage('map')} />
        ) : page === 'saved' ? (
          <SavedPage
            savedCafes={savedCafes}
            sessionId={sessionId}
            onGoToMap={() => setPage('map')}
            onUnsave={handleSave}
            onRefreshSaved={fetchSaved}
          />
        ) : (
          <>
            <FilterBar filters={filters} setFilters={setFilters} />
            <div className="main-layout">
              <MapView
                cafes={cafes}
                selectedCafe={selectedCafe}
                onSelectCafe={setSelectedCafe}
                savedCafeIds={savedCafeIds}
              />
              {selectedCafe && (
                <CafeDrawer
                  cafe={selectedCafe}
                  onClose={() => setSelectedCafe(null)}
                  onSave={handleSave}
                  isSaved={savedCafeIds.has(selectedCafe.id)}
                />
              )}
            </div>
          </>
        )}

      {loading && <div className="loading-overlay">🍵 Brewing your map...</div>}
    </div>
  );
}

export default App;