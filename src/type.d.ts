declare module "leaflet";

interface IMainContext {
  currentIP: string | null;
  setCurrentIP: Dispatch<SetStateAction<string | null>>;
  isp: string;
  city: string;
  region: string;
  timezone: string;
  country: string;
  searchIP: string;
  setSearchIP: React.Dispatch<React.SetStateAction<string>>;
  lat: number;
  lng: number;
}
