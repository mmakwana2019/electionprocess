import React, { useState, useCallback, useMemo } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { Search, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Map.module.css';

const containerStyle = {
  width: '100%',
  height: '100%'
};

const center = {
  lat: 40.7128,
  lng: -74.0060
};

const mockLocations = [
  {
    id: 1,
    name: 'Downtown Community Center',
    address: '123 Main St, New York, NY 10001',
    hours: '6:00 AM - 9:00 PM',
    lat: 40.7128,
    lng: -74.0060
  },
  {
    id: 2,
    name: 'Westside High School',
    address: '456 West Ave, New York, NY 10002',
    hours: '6:00 AM - 9:00 PM',
    lat: 40.7200,
    lng: -74.0100
  },
  {
    id: 3,
    name: 'East Library Public Hall',
    address: '789 East Blvd, New York, NY 10003',
    hours: '7:00 AM - 8:00 PM',
    lat: 40.7050,
    lng: -73.9980
  }
];

const Map: React.FC = () => {
  const { t } = useLanguage();
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [activeLocation, setActiveLocation] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLocations = useMemo(() => {
    return mockLocations.filter(loc => 
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.address.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  const getDirectionsUrl = (lat: number, lng: number) => {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  };

  return (
    <div className={`container ${styles.mapContainer}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>{t('map_title')}</h1>
        <p className={styles.subtitle}>{t('map_subtitle')}</p>
      </div>

      <div className={styles.searchWrapper}>
        <div className={styles.searchBar}>
          <Search size={20} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder={t('map_search_placeholder')} 
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className={styles.contentWrapper}>
        <div className={styles.sidebar}>
          {filteredLocations.length > 0 ? (
            filteredLocations.map((loc) => (
              <div 
                key={loc.id} 
                className={`glass-panel ${styles.locationCard} ${activeLocation === loc.id ? styles.active : ''}`}
                onClick={() => {
                  setActiveLocation(loc.id);
                  if (map) {
                    map.panTo({ lat: loc.lat, lng: loc.lng });
                    map.setZoom(15);
                  }
                }}
              >
                <div className={styles.locationName}>{loc.name}</div>
                <div className={styles.locationAddress}>{loc.address}</div>
                <div className={styles.locationHours}>Hours: {loc.hours}</div>
                <a 
                  href={getDirectionsUrl(loc.lat, loc.lng)} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.directionsLink}
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink size={14} />
                  Get Directions
                </a>
              </div>
            ))
          ) : (
            <div className={styles.noResults}>No locations found matching your search.</div>
          )}
        </div>

        <div className={styles.mapArea}>
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={center}
              zoom={13}
              onLoad={onLoad}
              onUnmount={onUnmount}
              options={{
                styles: [
                  { elementType: "geometry", stylers: [{ color: "#020617" }] },
                  { elementType: "labels.text.stroke", stylers: [{ color: "#020617" }] },
                  { elementType: "labels.text.fill", stylers: [{ color: "#94a3b8" }] },
                  {
                    featureType: "water",
                    elementType: "geometry",
                    stylers: [{ color: "#0f172a" }],
                  },
                  {
                    featureType: "road",
                    elementType: "geometry",
                    stylers: [{ color: "#1e293b" }],
                  },
                ],
                disableDefaultUI: true,
                zoomControl: true,
              }}
            >
              {filteredLocations.map((loc) => (
                <Marker
                  key={loc.id}
                  position={{ lat: loc.lat, lng: loc.lng }}
                  onClick={() => setActiveLocation(loc.id)}
                  icon={{
                    path: google.maps.SymbolPath.CIRCLE,
                    scale: 10,
                    fillColor: activeLocation === loc.id ? "#10b981" : "#3b82f6",
                    fillOpacity: 1,
                    strokeColor: "#ffffff",
                    strokeWeight: 2,
                  }}
                />
              ))}
              
              {activeLocation !== null && (
                <InfoWindow
                  position={{
                    lat: mockLocations.find(l => l.id === activeLocation)?.lat || 0,
                    lng: mockLocations.find(l => l.id === activeLocation)?.lng || 0
                  }}
                  onCloseClick={() => setActiveLocation(null)}
                >
                  <div style={{ color: '#000', padding: '10px', maxWidth: '200px' }}>
                    <h3 style={{ margin: '0 0 5px 0', fontSize: '14px', fontWeight: 'bold' }}>
                      {mockLocations.find(l => l.id === activeLocation)?.name}
                    </h3>
                    <p style={{ margin: '0 0 10px 0', fontSize: '12px' }}>
                      {mockLocations.find(l => l.id === activeLocation)?.address}
                    </p>
                    <a 
                      href={getDirectionsUrl(
                        mockLocations.find(l => l.id === activeLocation)?.lat || 0,
                        mockLocations.find(l => l.id === activeLocation)?.lng || 0
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#3b82f6', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none', fontWeight: 'bold' }}
                    >
                      <ExternalLink size={12} />
                      Open in Maps
                    </a>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          ) : (
            <div className="flex-center" style={{ height: '100%', background: 'var(--glass-bg)' }}>
              <div className="animate-pulse">Loading Map...</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Map;
