import React, { useState } from 'react'
import './comps.css'

function SearchField({ setCity }) {
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const getWeather = async () => {
    if (search.trim()) {
      setIsLoading(true);
      setCity(search.trim());
      setSearch(''); // Clear input after search
      // Loading state will be handled by CityCard
      setTimeout(() => setIsLoading(false), 1000); // Reset loading after animation
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      getWeather();
    }
  }

  return (
    <div className="App">
      <h2>🌤️ moRan</h2>
      <div className="Main-header">
        <div className="title">
          Get instant weather information for any city around the world
        </div>
        <div className="input">
          <input
            value={search}
            maxLength='50'
            placeholder='Enter city name...'
            onChange={(e) => setSearch(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
          />
          <button
            onClick={getWeather}
            disabled={isLoading || !search.trim()}
          >
            {isLoading ? '🔍 Searching...' : '🌤️ Get Weather'}
          </button>
        </div>
        {isLoading && (
          <div style={{
            marginTop: '1rem',
            padding: '1rem',
            background: 'rgba(56, 161, 105, 0.1)',
            borderRadius: '10px',
            border: '1px solid rgba(56, 161, 105, 0.2)'
          }}>
            <p style={{ margin: 0, color: 'var(--accent)' }}>
              🌍 Searching for weather data...
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchField