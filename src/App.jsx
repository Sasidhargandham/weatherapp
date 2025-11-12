import React, { useState } from "react";

const App = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const apiKey = import.meta.env.VITE_API; // 🔹 Replace with your WeatherAPI.com key
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`
      );

      if (!response.ok) throw new Error("City not found");

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-500 via-indigo-600 to-indigo-800 flex flex-col items-center justify-center p-6 text-white font-sans transition-all">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-8 tracking-wide drop-shadow-lg">
        🌦️ Weather Forecast
      </h1>

      {/* Search Bar */}
      <div className="flex flex-col md:flex-row items-center gap-3 mb-8 bg-white/10 backdrop-blur-lg rounded-2xl p-4 shadow-lg w-full max-w-md">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
          className="px-4 py-3 rounded-xl text-gray-900 w-full outline-none bg-white/80 placeholder-gray-500 shadow-inner focus:ring-2 focus:ring-yellow-400 transition-all"
        />
        <button
          onClick={fetchWeather}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded-xl transition-all shadow-md hover:scale-105"
        >
          Search
        </button>
      </div>

      {/* Loading & Error */}
      {loading && <p className="text-lg animate-pulse">Fetching weather...</p>}
      {error && <p className="text-red-300 text-lg font-medium">{error}</p>}

      {/* Weather Card */}
      {weather && (
        <div className="bg-white/20 backdrop-blur-2xl p-8 rounded-3xl shadow-2xl text-center w-full max-w-md border border-white/30 transition-all hover:scale-105">
          <h2 className="text-3xl font-bold mb-2 drop-shadow-sm">
            {weather.location.name}, {weather.location.country}
          </h2>
          <img
            src={weather.current.condition.icon}
            alt="weather icon"
            className="mx-auto w-24 h-24 drop-shadow-lg"
          />
          <p className="text-6xl font-extrabold mb-2">{weather.current.temp_c}°C</p>
          <p className="text-xl font-medium mb-4 opacity-90">
            {weather.current.condition.text}
          </p>
          <div className="flex justify-center gap-6 text-sm md:text-base opacity-80">
            <p>💧 Humidity: {weather.current.humidity}%</p>
            <p>💨 Wind: {weather.current.wind_kph} kph</p>
          </div>
        </div>
      )}

      {/* Footer */}
      <p className="text-xs mt-10 opacity-70">
        Powered by{" "}
        <a
          href="https://www.weatherapi.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-yellow-300 transition"
        >
          WeatherAPI.com
        </a>
      </p>
    </div>
  );
};

export default App;
