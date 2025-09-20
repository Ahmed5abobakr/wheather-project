import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const [city, setCity] = useState("Cairo");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const fetchWeather = async () => {
    try {
      const apiKey = process.env.REACT_APP_OPENWEATHER_KEY;
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=d20cf5be611db31dfb3f179b15a1895b&lang=ar`
      );

      if (!res.ok) {
        const errorData = await res.json(); // نقرأ الرد حتى لو فيه خطأ
        throw new Error(errorData.message || "حدث خطأ غير معروف");
      }

      const data = await res.json();
      setWeather(data);
      setError(null);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather();
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4">تطبيق الطقس</h1>
      <form onSubmit={handleSubmit} className="d-flex gap-2 mb-4">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="form-control"
          placeholder="اكتب اسم المدينة"
        />
        <button type="submit" className="btn btn-primary">
          بحث
        </button>
      </form>

      {error && <p className="text-danger">{error}</p>}

      {weather && (
        <div className="border p-3 rounded">
          <h2>{weather.name}</h2>
          <p>درجة الحرارة: {Math.round(weather.main.temp)}°C</p>
          <p>الرطوبة: {weather.main.humidity}%</p>
          <p>السماء: {weather.weather[0].description}</p>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="icon"
          />
        </div>
      )}
    </div>
  );
}
console.log("API Key:", process.env.REACT_APP_OPENWEATHER_KEY);
