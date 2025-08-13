import { createContext, useContext, useState, useEffect } from "react";

const UnitsContext = createContext();
export const useUnits = () => useContext(UnitsContext);

export default function UnitsProvider({ children }) {
  const [units, setUnits] = useState(() =>
    localStorage.getItem("units") || "metric" // "metric"=°C, "imperial"=°F
  );

  useEffect(() => localStorage.setItem("units", units), [units]);

  const toggleUnits = () =>
    setUnits((u) => (u === "metric" ? "imperial" : "metric"));

  const symbol = units === "metric" ? "°C" : "°F";

  return (
    <UnitsContext.Provider value={{ units, symbol, toggleUnits }}>
      {children}
    </UnitsContext.Provider>
  );
}
