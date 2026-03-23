import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

export default function RequestMap({ location }) {
  if (!location) return null;

  return (
    <div style={{ height: "100%", width: "100%" }}>
      <MapContainer
        center={[location.lat, location.lng]}
        zoom={14}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={[location.lat, location.lng]}>
          <Popup>User Location</Popup>
        </Marker>

      </MapContainer>
    </div>
  );
}