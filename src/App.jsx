import React, { useState } from 'react';
import axios from 'axios';
import MapComponent from './components/MapComponent';
import Sidebar from './components/Sidebar';
import SearchBox from './components/SearchBox';

function App() {
  const [selectedLocation, setSelectedLocation] = useState(null);

  const fetchElevation = async (lat, lng) => {
    try {
      const response = await axios.get(
        `https://api.open-meteo.com/v1/elevation?latitude=${lat}&longitude=${lng}`
      );
      if (response.data && response.data.elevation) {
        return response.data.elevation[0];
      }
    } catch (error) {
      console.error("Error fetching elevation:", error);
    }
    return null;
  };

  // When user selects from SearchBox
  const handleLocationSelect = async (location) => {
    setSelectedLocation(location);
    const elevation = await fetchElevation(location.lat, location.lng);
    if (elevation !== null) {
      setSelectedLocation(prev => {
        if (prev && prev.lat === location.lat && prev.lng === location.lng) {
          return { ...prev, elevation };
        }
        return prev;
      });
    }
  };

  // When user clicks on map
  const handleMapClick = async (latlng) => {
    // Optimistically update markers with lat/lng immediately
    const newLocation = {
      lat: latlng.lat,
      lng: latlng.lng,
      address: 'Loading address...',
      displayName: 'Loading...'
    };
    setSelectedLocation(newLocation);

    // Reverse Geocoding to get address
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latlng.lat}&lon=${latlng.lng}`
      );
      if (response.data) {
        setSelectedLocation(prev => {
          // Only update if it's the same click (simple check: lat/lng matches)
          if (prev && prev.lat === latlng.lat && prev.lng === latlng.lng) {
            return {
              ...prev,
              displayName: response.data.display_name,
              address: response.data.display_name
            };
          }
          return prev;
        });
      }

      // Fetch elevation
      const elevation = await fetchElevation(latlng.lat, latlng.lng);
      if (elevation !== null) {
        setSelectedLocation(prev => {
          if (prev && prev.lat === latlng.lat && prev.lng === latlng.lng) {
            return { ...prev, elevation };
          }
          return prev;
        });
      }

    } catch (error) {
      console.error("Reverse geocoding error:", error);
      setSelectedLocation(prev => ({
        ...prev,
        address: 'Address not found',
        displayName: 'Unknown Location'
      }));
    }
  };

  const handleClearLocation = () => {
    setSelectedLocation(null);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', position: 'relative' }}>
      <Sidebar selectedLocation={selectedLocation} onClearLocation={handleClearLocation} />

      <div style={{ flex: 1, position: 'relative', marginLeft: 'var(--sidebar-width)' }}>
        <SearchBox onLocationSelect={handleLocationSelect} />
        <MapComponent
          selectedLocation={selectedLocation}
          onMapClick={handleMapClick}
        />
      </div>

      {/* Mobile responsive fix for sidebar overlap/layout */}
      <style>{`
        @media (max-width: 768px) {
            div[style*="marginLeft"] {
                margin-left: 0 !important;
            }
        }
      `}</style>
    </div>
  );
}

export default App;
