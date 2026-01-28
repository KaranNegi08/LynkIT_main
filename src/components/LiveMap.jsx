import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import L from "leaflet";

// Fix marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
});

const LiveMap = () => {
  // Simulated route coordinates (Shekou → Mundra)
  const route = [
    [22.5431, 114.0579],  // China
    [20.5937, 78.9629],   // India mid
    [22.8397, 69.3520],   // Mundra
  ];

  const [positionIndex, setPositionIndex] = useState(0);
  const [currentPosition, setCurrentPosition] = useState(route[0]);

  // Simulate real-time movement
  useEffect(() => {
    const interval = setInterval(() => {
      setPositionIndex((prev) => {
        const next = (prev + 1) % route.length;
        setCurrentPosition(route[next]);
        return next;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <MapContainer
      center={currentPosition}
      zoom={4}
      style={{ height: "400px", width: "100%", borderRadius: "10px" }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Route Line */}
      <Polyline positions={route} color="#FF6B00" />

      {/* Moving Marker */}
      <Marker position={currentPosition}>
        <Popup>Container In Transit</Popup>
      </Marker>
    </MapContainer>
  );
};

export default LiveMap;
