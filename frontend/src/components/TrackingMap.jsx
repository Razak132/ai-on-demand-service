import TrackingMap from "./TrackingMap";
import { useLocation } from "react-router-dom";

export default function Tracking(){

const location = useLocation();

const userLocation = location.state?.location;

if(!userLocation){

return <p>No location available</p>;

}

return(

<div className="p-10">

<h1 className="text-2xl font-bold mb-6">
Live Mechanic Tracking
</h1>

<TrackingMap userLocation={userLocation}/>

</div>

);

}