import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { MapPin, Navigation, MousePointer2, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import { useCart } from '../context/CartContext';
import './FarmerMap.css';

// Fix for Leaflet default icon issue
const DefaultIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Sub-component to handle map fly-to
const MapController = ({ center, zoom }) => {
    const map = useMap();
    if (center) {
        map.flyTo(center, zoom, { duration: 1.5 });
    }
    return null;
};

const FarmerMap = ({ onFarmerSelect }) => {
    const navigate = useNavigate();
    const { farmers } = useCart();
    const [mapView, setMapView] = useState({ center: [9.0820, 8.6753], zoom: 6 });

    // Dynamically get unique cities/states from our farmer data to support all of Nigeria
    // Valid fallback coordinates for common Nigerian locations
    const getFarmerCoords = (farmer) => {
        if (farmer.coords && Array.isArray(farmer.coords) && farmer.coords.length === 2) {
            return farmer.coords;
        }

        const loc = farmer.location.toLowerCase();
        if (loc.includes('lagos') || loc.includes('ikeja') || loc.includes('lekki')) return [6.5244, 3.3792];
        if (loc.includes('oyo') || loc.includes('ibadan')) return [7.3775, 3.9470];
        if (loc.includes('abuja')) return [9.0765, 7.3986];
        if (loc.includes('kano')) return [12.0022, 8.5920];
        if (loc.includes('rivers') || loc.includes('port harcourt')) return [4.8156, 7.0498];
        if (loc.includes('plateau') || loc.includes('jos')) return [9.8965, 8.8583];

        // Random fallback around Nigeria center if completely unknown
        // Using a pseudo-random based on id to keep it consistent per render
        const seed = farmer.id % 1000;
        return [9.0820 + (seed / 2000), 8.6753 + (seed / 2000)];
    };

    // Dynamically get unique cities/states from our farmer data to support all of Nigeria
    // Dynamically get unique cities/states from our farmer data to support all of Nigeria
    const dynamicLocations = [
        { name: 'National View', coords: [9.0820, 8.6753], zoom: 6 },
        ...Array.from(new Set(farmers
            .filter(f => f && f.location && typeof f.location === 'string')
            .map(f => f.location.split(',')[0].trim())))
            .slice(0, 5)
            .map(locName => {
                const farmer = farmers.find(f => f.location && f.location.startsWith(locName));
                if (!farmer) return null; // Should not happen given logic above, but safety first
                return {
                    name: locName,
                    coords: getFarmerCoords(farmer),
                    zoom: 11
                };
            })
            .filter(loc => loc !== null) // Remove any nulls
    ];

    return (
        <div className="map-wrapper" style={{ gridColumn: '1 / -1' }}>
            <div className="map-header">
                <h3 className="map-title">
                    <MapPin size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
                    Interactive Farm Locator
                </h3>
                <div className="location-shortcuts">
                    {dynamicLocations.map(loc => (
                        <button
                            key={loc.name}
                            onClick={() => setMapView({ center: loc.coords, zoom: loc.zoom })}
                            className={`loc-btn ${mapView.center[0] === loc.coords[0] ? 'active' : ''}`}
                        >
                            {loc.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="map-container">
                <MapContainer center={mapView.center} zoom={mapView.zoom} scrollWheelZoom={false} style={{ height: '450px', width: '100%', borderRadius: '16px' }}>
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <MapController center={mapView.center} zoom={mapView.zoom} />
                    {farmers.map(farmer => {
                        const coords = getFarmerCoords(farmer);
                        return (
                            <Marker key={farmer.id} position={coords}>
                                <Popup>
                                    <div className="farmer-popup">
                                        <div className="popup-image">
                                            <img src={farmer.image} alt={farmer.name} />
                                        </div>
                                        <div className="popup-info">
                                            <h4>{farmer.name}</h4>
                                            <p><MapPin size={12} /> {farmer.location}</p>
                                            {farmer.crops && (
                                                <div className="popup-crops">
                                                    {farmer.crops.slice(0, 3).map(crop => (
                                                        <span key={crop} className="crop-tag">{crop}</span>
                                                    ))}
                                                </div>
                                            )}
                                            <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.5rem' }}>
                                                <button
                                                    onClick={() => onFarmerSelect(farmer.id)}
                                                    className="btn-popup-visit"
                                                    style={{ background: '#40916c', flex: 1 }}
                                                >
                                                    <Package size={14} /> Show Listings
                                                </button>
                                                <button
                                                    onClick={() => navigate(`/farmer/${farmer.id}`)}
                                                    className="btn-popup-visit"
                                                    style={{ flex: 1 }}
                                                >
                                                    <MousePointer2 size={14} /> Full Store
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </Popup>
                            </Marker>
                        );
                    })}
                </MapContainer>
            </div>
            <p className="map-hint">
                <Navigation size={14} /> Click a city above or a marker on the map to find fresh produce near you.
            </p>
        </div>
    );
};

export default FarmerMap;
