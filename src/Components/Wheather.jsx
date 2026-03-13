import React, { useState } from "react";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  const apiKey = "4e4464d35f4f1ac837599d5fa3ba0541";

  const fetchWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      setWeatherData(null);
      return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("City not found");
      const data = await response.json();
      setWeatherData(data);
      setError("");
    } catch (err) {
      setError("Error fetching weather data. Please try again.");
      setWeatherData(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-600 p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-6 sm:p-8 text-white">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 animate-pulse">Weather App</h2>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 px-4 py-2 rounded-xl bg-white/20 placeholder-white text-white outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
          <button
            onClick={fetchWeather}
            className="px-5 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 transition font-medium"
          >
            Search
          </button>
        </div>

        <div className="text-center space-y-3">
          {error && <p className="text-red-500 font-medium">{error}</p>}

          {weatherData && (
            <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
              <h2 className="text-xl font-semibold mb-2">Weather in {weatherData.name}</h2>
              <p>Temperature: {weatherData.main.temp} °C</p>
              <p>Weather: {weatherData.weather[0].description}</p>
              <p>Humidity: {weatherData.main.humidity}%</p>
              <p>Wind Speed: {weatherData.wind.speed} m/s</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherApp;