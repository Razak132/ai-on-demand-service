import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { useState, useEffect } from "react";

function LocationMarker({position,setPosition,setLocation}){

useMapEvents({

click(e){

const coords = {
lat:e.latlng.lat,
lng:e.latlng.lng
};

setPosition(coords);
setLocation(coords);

}

});

return position ? <Marker position={[position.lat,position.lng]} /> : null;

}

export default function MapPicker({setLocation}){

const [position,setPosition] = useState(null);

useEffect(()=>{

navigator.geolocation.getCurrentPosition(

(pos)=>{

const coords = {
lat:pos.coords.latitude,
lng:pos.coords.longitude
};

setPosition(coords);
setLocation(coords);

},

()=>{
console.log("Location permission denied");
}

);

},[]);

return(

<MapContainer
center={position ? [position.lat,position.lng] : [16.5062,80.6480]}
zoom={13}
style={{height:"400px",width:"100%"}}
>

<TileLayer
url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>

<LocationMarker
position={position}
setPosition={setPosition}
setLocation={setLocation}
/>

</MapContainer>

);

}