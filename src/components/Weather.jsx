
import { useEffect, useState } from "react";

function Weather() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        // ✅ Fetch city
        fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
        )
          .then((res) => res.json())
          .then((data) => {
            setCity(
              data.address.city ||
                data.address.town ||
                data.address.village ||
                "Unknown"
            );
          });

        // ✅ Fetch weather (UPDATED API)
        fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`
        )
          .then((res) => res.json())
          .then((data) => {
            setWeather({
              ...data.current_weather,
              max: data.daily.temperature_2m_max[0],
              min: data.daily.temperature_2m_min[0],
              sunrise: data.daily.sunrise[0],
              sunset: data.daily.sunset[0],
            });
          });
      },
      (error) => {
        console.log("Location error:", error);
      }
    );
  }, []);

  if (!weather) return <p>Loading...</p>;

  return (
    <div>
      <h3>📍 {city}</h3>
      <h2>📍 Current Weather</h2>

      <p>🌡️ Temperature: {weather.temperature}°C</p>
      <p>🔺 Max Temp: {weather.max}°C</p>
      <p>🔻 Min Temp: {weather.min}°C</p>

      <p>💨 Wind Speed: {weather.windspeed} km/h</p>

      <p>🌅 Sunrise: {weather.sunrise.split("T")[1]}</p>
      <p>🌇 Sunset: {weather.sunset.split("T")[1]}</p>

      <p>☁️ Weather Code: {weather.weathercode}</p>
    </div>
  );
}

export default Weather;