import { useTheme } from "../contexts/ThemeContext";
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button onClick={toggleTheme} className="btn secondary">
      Tema: {theme === "dark" ? "Oscuro" : "Claro"}
    </button>
  );
}
