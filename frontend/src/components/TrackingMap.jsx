import { MapContainer, TileLayer, Marker, Polyline, useMap } from "react-leaflet";
import { useEffect, useState } from "react";
import polyline from "@mapbox/polyline";
import L from "leaflet";

/* 🚗 CUSTOM ICONS */

// Mechanic Car Icon
const carIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/744/744465.png",
  iconSize: [35, 35],
});

const userIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/64/64113.png",
  iconSize: [30, 30],
});


/* AUTO CENTER MAP */
function Recenter({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.setView(position, 15, { animate: true });
    }
  }, [position]);

  return null;
}

export default function TrackingMap({ userLocation, mechanicLocation }) {

  const [route, setRoute] = useState([]);
  const [animatedPos, setAnimatedPos] = useState(null);

  /* FETCH ROUTE */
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

      const coords = polyline.decode(data.routes[0].geometry);
      const routeCoords = coords.map((c) => [c[0], c[1]]);

      setRoute(routeCoords);

    } catch (err) {
      console.log("Route error", err);
    }
  };

  /* SMOOTH MOVEMENT */
  useEffect(() => {
    if (!mechanicLocation) return;

    if (!animatedPos) {
      setAnimatedPos([mechanicLocation.lat, mechanicLocation.lng]);
      return;
    }

    let lat = animatedPos[0];
    let lng = animatedPos[1];

    const targetLat = mechanicLocation.lat;
    const targetLng = mechanicLocation.lng;

    const interval = setInterval(() => {
      lat += (targetLat - lat) * 0.1;
      lng += (targetLng - lng) * 0.1;

      setAnimatedPos([lat, lng]);

    }, 100);

    return () => clearInterval(interval);

  }, [mechanicLocation]);

  if (!userLocation) return null;

  return (
    <MapContainer
      center={[userLocation.lat, userLocation.lng]}
      zoom={15}
      style={{ height: "100%", width: "100%" }}
    >
      {/* MAP */}
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* AUTO FOLLOW */}
      {animatedPos && <Recenter position={animatedPos} />}

      {/* USER */}
      <Marker
        position={[userLocation.lat, userLocation.lng]}
        icon={userIcon}
      />

      {/* MECHANIC */}
      {animatedPos && (
        <Marker
          position={animatedPos}
          icon={carIcon}
        />
      )}

      {/* ROUTE */}
      {route.length > 0 && (
        <Polyline
          positions={route}
          pathOptions={{
            color: "#2563eb",
            weight: 5,
            opacity: 0.8,
          }}
        />
      )}

    </MapContainer>
  );
}