import { useState } from "react";
import axios from "axios";
import "./App.css"; // Make sure this matches your CSS file name

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const fetchWeather = async () => {
    if (!city) return alert("Please enter a city name!");

    try {
      const res = await axios.get(`/weather?city=${city}`);
      setData(res.data);
    } catch (err) {
      alert("City not found or API error");
      setData(null);
    }
  };

  return (
    <div className="weather-container">
      <h2>Weather App 🌦️</h2>
      <input
        className="weather-input"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
      />
      <button className="weather-button" onClick={fetchWeather}>
        Get Weather
      </button>

      {data && (
        <div className="weather-data">
          <h3>{data.name}</h3>
          <p><strong>{data.weather[0].description}</strong></p>
          <p>Temperature: {data.main.temp}°C</p>
          <p>Feels like: {data.main.feels_like}°C</p>
          <p>Humidity: {data.main.humidity}%</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
