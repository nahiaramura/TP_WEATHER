import { useWeather } from "../contexts/WeatherContext";

export default function UseMyLocation() {
  const { loadByCoords } = useWeather();

  const handleClick = () => {
    if (!navigator.geolocation) return alert("Geolocalización no soportada");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lon } = pos.coords;
        await loadByCoords({ lat, lon, name: "Mi ubicación" });
      },
      (err) => alert("No se pudo obtener ubicación: " + err.message),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return <button className="btn secondary" onClick={handleClick}>Usar mi ubicación</button>;
}
