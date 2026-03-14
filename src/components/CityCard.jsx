import React, { useState, useEffect } from 'react'
import "./comps.css"

function CityCard({name}) {
    const [more, setMore] = useState(false);
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const dispMore = () => setMore(!more);

    useEffect(() => {
        const fetchWeather = async () => {
            if (!name) return;
            setLoading(true);
            setError(null);
            try {
                const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
                const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${API_KEY}&units=metric`);
                if (!response.ok) throw new Error('City not found');
                const data = await response.json();
                setWeather(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchWeather();
    }, [name]);

  return (
      <>
      
          <div className="CityCard">
          
          <div className="Header">
              <div className="CityName">
                      <p>City: {name}</p>
              </div>
              <div className="Country">
                  <p>Country: {weather ? weather.sys.country : 'Tanzania'}</p>
              </div>
          </div>

          {loading && <p>Loading weather...</p>}
          {error && <p>Error: {error}</p>}
          {weather && (
          <div className="WeatherDetails">
              <div> <h3>🌡Temp:</h3> {weather.main.temp}°C</div>
              <div> <h3>⛈Rain:</h3> {weather.rain ? weather.rain['1h'] || 0 : 0}mm</div>
              <div> <h3>🌪Wind:</h3> {weather.wind.speed} m/s</div>
              <div> <h3>💧Humidity:</h3> {weather.main.humidity}%</div>
              <div> <h3>☁Clouds:</h3> {weather.clouds.all}%</div>
              <div> <h3>👁Visibility:</h3> {weather.visibility / 1000} km</div>
              <div> <h3>🌥Weather:</h3> {weather.weather[0].description}</div>
          </div>
          )}
        <button onClick={dispMore}>{ more? "less" : "more" }</button>
          </div>
          

          <div className="more" style={{display: more? "block" : "none" }}>
             
          </div>
      
      </>
  )
}

export default CityCard