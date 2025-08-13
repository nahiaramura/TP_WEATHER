import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_OWM_BASE,
  params: { appid: import.meta.env.VITE_OWM_API_KEY },
});

export const geocodeCity = async (q) => {
  const { data } = await api.get("/geo/1.0/direct", { params: { q, limit: 1 }});
  return data?.[0] || null; // { name, lat, lon, country, state? }
};

export const getCurrentWeather = async ({ lat, lon, units }) => {
  const { data } = await api.get("/data/2.5/weather", { params: { lat, lon, units }});
  return data;
};

export const getForecast = async ({ lat, lon, units }) => {
  const { data } = await api.get("/data/2.5/forecast", { params: { lat, lon, units }});
  return data; // list con intervalos de 3h
};
