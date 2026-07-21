import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapView.css';

// Custom matcha pin icon
const matchaIcon = L.divIcon({
  className: 'matcha-pin',
  html: `<div class="pin-dot">🍵</div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -20]
});

const savedIcon = L.divIcon({
  className: 'matcha-pin',
  html: `<div class="pin-dot pin-saved">🌟</div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -20]
});

// Centers map on selected cafe
function FlyToSelected({ cafe }) {
  const map = useMap();
  useEffect(() => {
    if (cafe) map.flyTo([cafe.lat, cafe.lng], 15, { duration: 0.8 });
  }, [cafe, map]);
  return null;
}

export default function MapView({ cafes, selectedCafe, onSelectCafe, savedCafeIds }) {
  // Center on OC/SD midpoint
  const center = [33.6, -117.7];

  return (
    <div className="map-wrapper">
      <MapContainer
        center={center}
        zoom={10}
        className="leaflet-container"
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {cafes.map(cafe => (
          cafe.lat && cafe.lng ? (
            <Marker
              key={cafe.id}
              position={[cafe.lat, cafe.lng]}
              icon={savedCafeIds.has(cafe.id) ? savedIcon : matchaIcon}
              eventHandlers={{ click: () => onSelectCafe(cafe) }}
            >
              <Popup>
                <strong>{cafe.name}</strong><br />
                {cafe.city} · {cafe.matcha_grade}
              </Popup>
            </Marker>
          ) : null
        ))}

        <FlyToSelected cafe={selectedCafe} />
      </MapContainer>
    </div>
  );
}