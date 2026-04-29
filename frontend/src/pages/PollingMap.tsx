import React, { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import './PollingMap.css';

const PollingMap: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [address, setAddress] = useState('');
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [marker, setMarker] = useState<google.maps.Marker | null>(null);

  useEffect(() => {
    const initMap = async () => {
      const loader = new Loader({
        apiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
        version: "weekly",
        libraries: ["places"]
      });

      try {
        const { Map } = await (loader as any).importLibrary("maps");
        if (mapRef.current) {
          const defaultLocation = { lat: 38.8977, lng: -77.0365 }; // Default to Washington DC
          const newMap = new Map(mapRef.current, {
            center: defaultLocation,
            zoom: 12,
            mapId: 'DEMO_MAP_ID', // Replace with an actual Map ID for advanced styling
            disableDefaultUI: true,
            zoomControl: true,
          });
          setMap(newMap);
        }
      } catch (error) {
        console.error("Error loading Google Maps:", error);
      }
    };

    initMap();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!map || !address) return;

    const geocoder = new google.maps.Geocoder();
    geocoder.geocode({ address: address }, (results, status) => {
      if (status === 'OK' && results && results[0]) {
        const location = results[0].geometry.location;
        map.setCenter(location);
        map.setZoom(14);
        
        if (marker) {
          marker.setMap(null);
        }

        const newMarker = new google.maps.Marker({
          map: map,
          position: location,
          title: "Your Location",
          animation: google.maps.Animation.DROP
        });
        
        setMarker(newMarker);
        
        // In a real app, you would query the Civic Info API here
        // to find actual polling locations near this coordinate
        // and plot those instead of just the user's location.
      } else {
        alert('Geocode was not successful for the following reason: ' + status);
      }
    });
  };

  return (
    <div className="map-page container animate-fade-in">
      <div className="map-header">
        <h1>Find Your Polling Location</h1>
        <p>Enter your registered voting address to find your designated polling place and operating hours.</p>
      </div>

      <div className="map-search-container glass-panel">
        <form onSubmit={handleSearch} className="map-search-form">
          <input 
            type="text" 
            className="address-input" 
            placeholder="Enter your street address..." 
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            aria-label="Voting address"
            required
          />
          <button type="submit" className="btn-primary" aria-label="Search for polling locations">Locate</button>
        </form>
      </div>

      <div className="map-wrapper glass-panel">
        <div ref={mapRef} className="google-map" aria-label="Interactive map showing polling locations">
          {/* Map injects here */}
        </div>
      </div>
      
      <div className="map-info">
        <h3>Why do I need to vote at a specific location?</h3>
        <p>In most jurisdictions, you are assigned a specific polling place based on your residential address. Voting at the correct location ensures you receive the ballot containing the specific local races you are eligible to vote in.</p>
      </div>
    </div>
  );
};

export default PollingMap;
