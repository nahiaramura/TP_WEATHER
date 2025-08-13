import dayjs from "dayjs";
import "dayjs/locale/es";
import { useWeather } from "../contexts/WeatherContext";
import { useUnits } from "../contexts/UnitsContext";

export default function CurrentCard() {
  const { data, place } = useWeather();
  const { symbol } = useUnits();

  if (!data?.current) return null;
  const c = data.current;
  const icon = c.weather?.[0]?.icon; // ej "10d"
  const desc = c.weather?.[0]?.description;

  return (
    <section className="card">
      <h2>{place?.name || "—"}</h2>
      <div className="temp-row">
        <img alt={desc} src={`https://openweathermap.org/img/wn/${icon}@2x.png`} />
        <div className="temp">{Math.round(c.main.temp)}{symbol}</div>
      </div>
      <p>{desc}</p>
      <p>{dayjs.unix(c.dt).locale("es").format("ddd D MMM, HH:mm")}</p>
      <div className="grid">
        <span>Humedad: {c.main.humidity}%</span>
        <span>Viento: {Math.round(c.wind.speed)} {symbol==="°C"?"m/s":"mph"}</span>
        <span>Sensación: {Math.round(c.main.feels_like)}{symbol}</span>
        <span>Presión: {c.main.pressure} hPa</span>
      </div>
    </section>
  );
}
