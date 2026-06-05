import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for Leaflet's default marker icons in Vite/React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapComponent = ({ source, destination }) => {
  // Default coordinates (e.g., center of map)
  const defaultCenter = [20.5937, 78.9629]; // India center

  // Fake coordinates for demonstration
  const locations = {
    'New Delhi': [28.6139, 77.2090],
    'Maldives': [3.2028, 73.2207],
    'Swiss Alps': [46.8182, 8.2275],
    'Kyoto': [35.0116, 135.7681],
    'Paris': [48.8566, 2.3522]
  };

  const sourceCoords = source && locations[source] ? locations[source] : null;
  const destCoords = destination && locations[destination] ? locations[destination] : null;

  // Calculate center and bounds based on selected locations
  const center = sourceCoords || destCoords || defaultCenter;
  
  return (
    <div className="w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl z-0 relative">
      <MapContainer 
        center={center} 
        zoom={sourceCoords && destCoords ? 3 : 4} 
        scrollWheelZoom={false} 
        className="w-full h-full min-h-[400px]"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png"
        />
        
        {sourceCoords && (
          <Marker position={sourceCoords}>
            <Popup className="bg-[var(--color-primary-blue)] text-white border border-white/20">
              <div className="font-bold text-[var(--color-neon-cyan)]">Source</div>
              <div>{source}</div>
            </Popup>
          </Marker>
        )}

        {destCoords && (
          <Marker position={destCoords}>
            <Popup>
              <div className="font-bold text-[var(--color-royal-purple)]">Destination</div>
              <div>{destination}</div>
            </Popup>
          </Marker>
        )}

        {sourceCoords && destCoords && (
          <Polyline 
            positions={[sourceCoords, destCoords]} 
            color="#06B6D4" 
            weight={3} 
            dashArray="10, 10" 
            className="animate-pulse"
          />
        )}
      </MapContainer>
      
      {/* Overlay panel for distance simulation */}
      {sourceCoords && destCoords && (
        <div className="absolute top-4 left-4 z-[400] bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl text-white">
          <p className="text-sm text-gray-400">Estimated Travel Distance</p>
          <p className="text-xl font-bold text-[var(--color-neon-cyan)]">
            ~{Math.floor(Math.random() * 4000) + 1000} km
          </p>
        </div>
      )}
    </div>
  );
};

export default MapComponent;
