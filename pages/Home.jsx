import CitySummaryList from "../components/CitySummaryList";
import UseMyLocation from "../components/UseMyLocation";
import { next24h, groupByDayMinMax, todayMinMax } from "../utils/weather"; // donde pegues helpers
import { useWeather } from "../contexts/WeatherContext";
import { useUnits } from "../contexts/UnitsContext";

export default function Home() {
  const { status, error, data, place } = useWeather();
  const { symbol } = useUnits();

  const list = data?.forecast?.list || [];
  const hours24 = next24h(list);
  const daily5 = groupByDayMinMax(list, 5);
  const today = todayMinMax(list);

  return (
    <main className="container">
      {/* … toolbar con SearchBar, UnitToggle, ThemeToggle, UseMyLocation … */}
      {status === "ready" && (
        <>
          {/* CurrentCard ya muestra temp actual; agregá hi/low de hoy si querés: */}
          {today && (
            <div className="card" style={{ marginTop: 8 }}>
              <strong>Hoy:</strong> min {Math.round(today.min)}{symbol} / max {Math.round(today.max)}{symbol}
            </div>
          )}

          {/* 24h / 3h */}
          <section className="card">
            <h3>Próximas 24 h</h3>
            <div className="forecast">
              {hours24.map((it) => (
                <div key={it.dt} className="forecast-item">
                  <div>{new Date(it.dt_txt).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})}</div>
                  <img src={`https://openweathermap.org/img/wn/${it.weather?.[0]?.icon}.png`} alt="" />
                  <div>{Math.round(it.main.temp)}{symbol}</div>
                </div>
              ))}
            </div>
          </section>

          {/* 5 días */}
          <section className="card">
            <h3>Próximos 5 días</h3>
            <div className="forecast">
              {daily5.map((d) => (
                <div key={d.date} className="forecast-item">
                  <div>{new Date(d.date).toLocaleDateString("es-AR",{weekday:"short", day:"numeric"})}</div>
                  <img src={`https://openweathermap.org/img/wn/${d.icon}.png`} alt={d.desc}/>
                  <div style={{ fontSize:14 }}>
                    {Math.round(d.min)}{symbol} / <strong>{Math.round(d.max)}{symbol}</strong>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <CitySummaryList/>
        </>
      )}
    </main>
  );
}
