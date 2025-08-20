import { createContext, useEffect, useState } from "react";
import "./App.css";
import Map from "./components/Map";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const mainContext = createContext<IMainContext>({
  currentIP: "",
  setCurrentIP: () => {},
  isp: "",
  city: "",
  region: "",
  timezone: "",
  country: "",
  searchIP: "",
  setSearchIP: () => {},
  lat: 41.7151,
  lng: 44.8271,
});

function App() {
  const [currentIP, setCurrentIP] = useState<string | null>(null);
  const [currentData, setCurrentData] = useState<any>({});
  const [searchIP, setSearchIP] = useState<string>("");
  const [, setSearchData] = useState<any>({});

  useEffect(() => {
    if (!searchIP) return;

    async function fetchSearchIp() {
      try {
        const res = await fetch(
          `https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}&ipAddress=${searchIP}`
        );
        const data = await res.json();
        setSearchData(data);
      } catch (err) {
        console.error("failed to fetch input address", err);
      }
    }

    fetchSearchIp();
  }, [searchIP]);

  const apiKey = import.meta.env.VITE_REACT_APP_GEO_API_KEY || "";

  useEffect(() => {
    async function fetchIP() {
      try {
        const res = await fetch("https://api.ipify.org?format=json");
        const data = await res.json();
        setCurrentIP(data.ip);
      } catch (err) {
        console.error("Failet to fetch");
      }
    }

    fetchIP();
  }, []);

  useEffect(() => {
    if (!currentIP) return;

    async function fetchGeo() {
      try {
        const res = await fetch(
          `https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}&ipAddress=${currentIP}`
        );
        const data = await res.json();
        setCurrentData(data);
      } catch (err) {
        console.error("Failed to fetch geo info:", err);
      }
    }

    fetchGeo();
  }, [currentIP]);

  console.log(currentIP);
  console.log(currentData);

  return (
    <>
      <mainContext.Provider
        value={{
          currentIP,
          setCurrentIP,
          isp: currentData.isp,
          city: currentData.location?.city,
          region: currentData.location?.region,
          timezone: currentData.location?.timezone,
          country: currentData.location?.country,
          searchIP,
          setSearchIP,
          lat: currentData.location?.lat,
          lng: currentData.location?.lng,
        }}>
        <div>
          <Header />
          <Map />
        </div>
      </mainContext.Provider>
      <Footer />
    </>
  );
}

export default App;
