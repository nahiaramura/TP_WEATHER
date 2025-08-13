import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles/globals.css";
import ThemeProvider from "./contexts/ThemeContext.jsx";
import UnitsProvider from "./contexts/UnitsContext.jsx";
import WeatherProvider from "./contexts/WeatherContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <UnitsProvider>
        <WeatherProvider>
          <App />
        </WeatherProvider>
      </UnitsProvider>
    </ThemeProvider>
  </React.StrictMode>
);
