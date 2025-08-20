import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { mainContext } from "../App";
import { useContext } from "react";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

export default function Map() {
  const { lat, lng, city, region, country } = useContext(mainContext);

  const safeLat = typeof lat === "number" && !isNaN(lat) ? lat : 41.7151;
  const safeLng = typeof lng === "number" && !isNaN(lng) ? lng : 44.8271;

  const position = [safeLat, safeLng];

  return (
    <div className="h-screen w-full">
      {/* @ts-ignore */}
      <MapContainer center={position} zoom={13} className="h-full w-full z-0">
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          /* @ts-ignore */
          attribution="&copy; OpenStreetMap contributors"
        />
        <Marker position={position}>
          <Popup>
            {city || "ქალაქი უცნობია"}, {region || "რეგიონი უცნობია"},{" "}
            {country || "ქვეყანა უცნობია"}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
