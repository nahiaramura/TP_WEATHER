import { useEffect, useState } from "react";
import { geocodeCity, getCurrentWeather } from "../api/owm";
import { useUnits } from "../contexts/UnitsContext";

const CITIES = ["New York, US", "Copenhagen, DK", "Ho Chi Minh City, VN"]; 
// podés cambiarlas

export default function CitySummaryList() {
  const { units, symbol } = useUnits();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let abort = false;
    (async () => {
      try {
        setLoading(true);
        const results = [];
        for (const q of CITIES) {
          const geo = await geocodeCity(q);
          if (!geo) continue;
          const cur = await getCurrentWeather({ lat: geo.lat, lon: geo.lon, units });
          results.push({
            name: `${geo.name}, ${geo.country}`,
            temp: Math.round(cur.main.temp),
            icon: cur.weather?.[0]?.icon,
            desc: cur.weather?.[0]?.description,
          });
        }
        if (!abort) setItems(results);
      } finally {
        if (!abort) setLoading(false);
      }
    })();
    return () => { abort = true; };
  }, [units]);

  if (loading) return <div className="card">Cargando ciudades…</div>;

  return (
    <section className="card">
      <h3>Grandes ciudades</h3>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:12 }}>
        {items.map((c) => (
          <div key={c.name} className="forecast-item">
            <div style={{ fontWeight:600 }}>{c.name}</div>
            <img src={`https://openweathermap.org/img/wn/${c.icon}.png`} alt={c.desc}/>
            <div>{c.temp}{symbol}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
