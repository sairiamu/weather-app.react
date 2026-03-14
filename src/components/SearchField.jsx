import React, { useState } from 'react'
import "./App.css"
import './comps.css'

function SearchField({ setCity }) {
  const [search, setSearch] = useState('');

  const getWeather = () => {
    if (search.trim()) {
      setCity(search.trim());
      setSearch(''); // Clear input after search
    }
  }

  return (
    <div className="App">
      <h2 style={{textAlign:"left"}}>moRan</h2>
        <div className="Main-header">
          <div className="title">
            Get instant weather any time
        </div>
            <div className="input">
                <input
                  value={search}
                  maxLength='15'
                  placeholder='search city....'
                  onChange={(e) => setSearch(e.target.value) }
                  onKeyPress={(e) => e.key === 'Enter' && getWeather()} />
                <button
                  onClick={getWeather}>
                  get weather
                </button>
            </div>
      </div>
      {search ? `loading weather...` : ""}
    </div>
  )
}

export default SearchField