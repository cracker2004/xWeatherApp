import React, { useState } from "react";

const App = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const apiUrl = "https://api.weatherapi.com/v1/current.json";
  const apiKey = "b764508c4b524a819e6124856252408";

  const onSearch = async () => {
    if (!city) {
      alert("Enter Valid City Name");
      return;
    }
    try {
      setWeatherData([]);
      setIsLoading(true);
      const response = await fetch(`${apiUrl}?key=${apiKey}&q=${city}`);
      if (!response.ok) {
        throw new Error("Network error: " + response.statusText);
      }

      const data = await response.json();
      const temp = [
        { type: "Temperature", value: data.current.temp_c + "°C" },
        { type: "Humidity", value: data.current.humidity + "%" },
        { type: "Condition", value: data.current.condition.text },
        { type: "Wind Speed", value: data.current.wind_kph + " kph" },
      ];
      setWeatherData(temp);
    } catch (error) {
      console.error("Fetch error:", error);
      setCity("");
      setWeatherData([]);
      alert("Failed to fetch weather data");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form">
        <input
          type="text"
          placeholder="Enter City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={onSearch}>Search</button>
      </div>
      {isLoading ? <p>Loading data...</p> : <></>}
      {weatherData.length ? (
        <div className="weather-cards">
          {weatherData.map((d) => (
            <div className="weather-card">
              <h3>{d.type}</h3>
              <p>{d.value}</p>
            </div>
          ))}
        </div>
      ) : (
        <></>
      )}
    </div>
  );
};

export default App;
