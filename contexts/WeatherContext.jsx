import { createContext, useContext, useEffect, useState } from "react";
import { geocodeCity, getCurrentWeather, getForecast } from "../api/owm";
import { useUnits } from "./UnitsContext";

const WeatherContext = createContext();
export const useWeather = () => useContext(WeatherContext);

export default function WeatherProvider({ children }) {
  const { units } = useUnits();
  const [status, setStatus] = useState("idle"); // idle | loading | ready | error
  const [error, setError] = useState("");
  const [place, setPlace] = useState(() => {
    try { return JSON.parse(localStorage.getItem("last_place")) || null; }
    catch { return null; }
  });
  const [data, setData] = useState(() => {
    try { return JSON.parse(localStorage.getItem("last_weather")) || null; }
    catch { return null; }
  });

  const loadByCoords = async ({ lat, lon, name }) => {
    try {
      setStatus("loading"); setError("");
      const [current, forecast] = await Promise.all([
        getCurrentWeather({ lat, lon, units }),
        getForecast({ lat, lon, units }),
      ]);
      const payload = { current, forecast };
      setData(payload);
      const p = { lat, lon, name };
      setPlace(p);
      localStorage.setItem("last_place", JSON.stringify(p));
      localStorage.setItem("last_weather", JSON.stringify(payload));
      setStatus("ready");
    } catch (e) {
      setStatus("error");
      setError("No se pudo obtener el clima.");
    }
  };

  const loadByCity = async (q) => {
    const geo = await geocodeCity(q);
    if (!geo) throw new Error("Ciudad no encontrada");
    await loadByCoords({ lat: geo.lat, lon: geo.lon, name: `${geo.name}, ${geo.country}` });
  };

  // Si cambia units, recargar si hay lugar seleccionado
  useEffect(() => {
    if (place?.lat && place?.lon) {
      loadByCoords(place);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [units]);

  return (
    <WeatherContext.Provider value={{
      status, error, data, place, loadByCoords, loadByCity
    }}>
      {children}
    </WeatherContext.Provider>
  );
}
