import { useState } from "react";
import useDebouncedValue from "../hooks/useDebouncedValue";
import { useWeather } from "../contexts/WeatherContext";

export default function SearchBar() {
  const { loadByCity } = useWeather();
  const [q, setQ] = useState("");
  const debounced = useDebouncedValue(q, 500);

  // auto-buscar con Enter o botón; opcional: autosearch con debounced
  const onSubmit = async (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    try { await loadByCity(q.trim()); }
    catch (err) { alert(err.message); }
  };

  return (
    <form onSubmit={onSubmit} className="search">
      <input
        placeholder="Buscar ciudad (ej: Córdoba, AR)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  );
}
