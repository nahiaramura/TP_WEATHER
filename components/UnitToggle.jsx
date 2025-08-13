import { useUnits } from "../contexts/UnitsContext";
export default function UnitToggle() {
  const { units, toggleUnits, symbol } = useUnits();
  return (
    <button onClick={toggleUnits} className="btn secondary">
      {units === "metric" ? "Cambiar a °F" : "Cambiar a °C"} ({symbol})
    </button>
  );
}
