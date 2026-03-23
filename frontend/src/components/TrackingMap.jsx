import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import { useEffect, useState } from "react";
import polyline from "@mapbox/polyline";

export default function TrackingMap({ userLocation, mechanicLocation }) {

  const [route, setRoute] = useState([]);

  useEffect(() => {
    if (userLocation && mechanicLocation) {
      fetchRoute();
    }
  }, [userLocation, mechanicLocation]);

  const fetchRoute = async () => {
    try {
      const res = await fetch(
        `https://api.openrouteservice.org/v2/directions/driving-car?api_key=eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjVhZmEyYzgwZmUxMDQyMTFiYmE3ZGRhYjVjYThiZTBhIiwiaCI6Im11cm11cjY0In0=&start=${mechanicLocation.lng},${mechanicLocation.lat}&end=${userLocation.lng},${userLocation.lat}`
      );

      const data = await res.json();

      const coords = polyline.decode(
        data.routes[0].geometry
      );

      const routeCoords = coords.map((c) => [c[0], c[1]]);

      setRoute(routeCoords);

    } catch (err) {
      console.log("Route error", err);
    }
  };

  if (!userLocation) return null;

  return (
    <MapContainer
      center={[userLocation.lat, userLocation.lng]}
      zoom={14}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* USER */}
      <Marker position={[userLocation.lat, userLocation.lng]} />

      {/* MECHANIC */}
      {mechanicLocation && (
        <Marker position={[mechanicLocation.lat, mechanicLocation.lng]} />
      )}

      {/* ROUTE LINE */}
      {route.length > 0 && (
        <Polyline positions={route} />
      )}

    </MapContainer>
  );
}