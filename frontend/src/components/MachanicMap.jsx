import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

export default function MechanicMap({userLocation,mechanicLocation}){

const mapContainerStyle = {
width:"100%",
height:"400px"
};

const center = userLocation || mechanicLocation;

return(

<LoadScript googleMapsApiKey="YOUR_GOOGLE_MAP_KEY">

<GoogleMap
mapContainerStyle={mapContainerStyle}
center={center}
zoom={13}
>

{/* USER LOCATION */}

{userLocation && (
<Marker
position={userLocation}
label="User"
/>
)}

{/* MECHANIC LOCATION */}

{mechanicLocation && (
<Marker
position={mechanicLocation}
label="Mechanic"
/>
)}

</GoogleMap>

</LoadScript>

);

}