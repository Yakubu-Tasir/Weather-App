import { useEffect, useState } from "react";

const API_BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

function useWeather(city) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) return;

    async function fetchWeather() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}?q=${city}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`
        );

        if (!response.ok) {
          throw new Error("City not found");
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [city]);

  return { data, loading, error };
}

export default useWeather;
