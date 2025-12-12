import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const LocationMarker = ({ position }) => {
    const map = useMap();

    useEffect(() => {
        if (position) {
            map.flyTo(position, 13);
        }
    }, [position, map]);

    return position === null ? null : (
        <Marker position={position}>
            <Popup>Selected Location</Popup>
        </Marker>
    );
};

const MapClickEvents = ({ onMapClick }) => {
    useMapEvents({
        click(e) {
            onMapClick(e.latlng);
        },
    });
    return null;
};

const MapComponent = ({ selectedLocation, onMapClick }) => {
    // Default to London if nothing selected initially, but we want the map to start somewhere.
    // Requirement: "Initial View: The map should load centered on a default location (e.g., coordinates for a major city)."
    const defaultCenter = [51.505, -0.09]; // London

    return (
        <MapContainer
            center={defaultCenter}
            zoom={13}
            scrollWheelZoom={true}
            style={{ height: "100%", width: "100%" }}
            zoomControl={false} // We can enable it or move it. Default is top-left.
        // Actually zoom control is good, but sidebar is on left. Let's move zoom control to top-right.
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* Helper to handle clicks on the map */}
            <MapClickEvents onMapClick={onMapClick} />

            {/* Marker for the selected location */}
            {selectedLocation && (
                <LocationMarker position={[selectedLocation.lat, selectedLocation.lng]} />
            )}

            {/* Standard zoom control, we can customize position if we imported ZoomControl, but this is default */}
        </MapContainer>
    );
};

export default MapComponent;
