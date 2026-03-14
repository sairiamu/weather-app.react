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
                if (!response.ok) throw new Error('City not found or API error');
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

    if (loading) {
        return (
            <div className="CityCard" style={{ textAlign: 'center', padding: '3rem' }}>
                <div style={{
                    fontSize: '3rem',
                    marginBottom: '1rem',
                    animation: 'spin 2s linear infinite'
                }}>
                    🌍
                </div>
                <h3 style={{ color: 'var(--accent)', margin: '0' }}>Loading weather for {name}...</h3>
                <p style={{ color: 'var(--text)', marginTop: '0.5rem' }}>
                    Fetching fresh data from around the world
                </p>
                <style>{`
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        );
    }

    if (error) {
        return (
            <div className="CityCard" style={{ textAlign: 'center', padding: '3rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
                <h3 style={{ color: '#e53e3e', margin: '0 0 1rem 0' }}>Weather Unavailable</h3>
                <p style={{ color: 'var(--text)', margin: '0' }}>{error}</p>
                <p style={{
                    color: 'var(--text)',
                    margin: '1rem 0 0 0',
                    fontSize: '0.9rem',
                    opacity: 0.8
                }}>
                    Try searching for another city or check your internet connection
                </p>
            </div>
        );
    }

    return (
        <>
            <div className="CityCard">
                <div className="Header">
                    <div className="CityName">
                        <p>🏙️ {name}</p>
                    </div>
                    <div className="Country">
                        <p>🌍 {weather ? weather.sys.country : 'Unknown'}</p>
                    </div>
                </div>

                {weather && (
                    <>
                        <div className="WeatherDetails">
                            <div>
                                <h3>🌡️</h3>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>
                                    {Math.round(weather.main.temp)}°C
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text)', marginTop: '0.25rem' }}>
                                    Feels like {Math.round(weather.main.feels_like)}°C
                                </div>
                            </div>

                            <div>
                                <h3>💧</h3>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>
                                    {weather.main.humidity}%
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text)', marginTop: '0.25rem' }}>
                                    Humidity
                                </div>
                            </div>

                            <div>
                                <h3>🌪️</h3>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>
                                    {weather.wind.speed} m/s
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text)', marginTop: '0.25rem' }}>
                                    Wind Speed
                                </div>
                            </div>

                            <div>
                                <h3>👁️</h3>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>
                                    {weather.visibility / 1000} km
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text)', marginTop: '0.25rem' }}>
                                    Visibility
                                </div>
                            </div>

                            <div>
                                <h3>☁️</h3>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>
                                    {weather.clouds.all}%
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text)', marginTop: '0.25rem' }}>
                                    Cloud Cover
                                </div>
                            </div>

                            <div>
                                <h3>🌤️</h3>
                                <div style={{
                                    fontSize: '1.1rem',
                                    fontWeight: 'bold',
                                    color: 'var(--accent)',
                                    textTransform: 'capitalize',
                                    lineHeight: '1.2'
                                }}>
                                    {weather.weather[0].description}
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text)', marginTop: '0.25rem' }}>
                                    Condition
                                </div>
                            </div>
                        </div>

                        <button onClick={dispMore}>
                            {more ? '🔽 Show Less' : '🔼 Show More Details'}
                        </button>
                    </>
                )}
            </div>

            <div className="more" style={{display: more ? "block" : "none" }}>
                {weather && (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1rem',
                        padding: '1rem'
                    }}>
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.8)',
                            padding: '1rem',
                            borderRadius: '10px',
                            textAlign: 'center'
                        }}>
                            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent)' }}>Pressure</h4>
                            <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: 'bold' }}>
                                {weather.main.pressure} hPa
                            </p>
                        </div>

                        <div style={{
                            background: 'rgba(255, 255, 255, 0.8)',
                            padding: '1rem',
                            borderRadius: '10px',
                            textAlign: 'center'
                        }}>
                            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent)' }}>Min/Max Temp</h4>
                            <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: 'bold' }}>
                                {Math.round(weather.main.temp_min)}° / {Math.round(weather.main.temp_max)}°
                            </p>
                        </div>

                        <div style={{
                            background: 'rgba(255, 255, 255, 0.8)',
                            padding: '1rem',
                            borderRadius: '10px',
                            textAlign: 'center'
                        }}>
                            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent)' }}>Sunrise/Sunset</h4>
                            <p style={{ margin: 0, fontSize: '1rem', fontWeight: 'bold' }}>
                                🌅 {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}
                                <br />
                                🌇 {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

export default CityCard