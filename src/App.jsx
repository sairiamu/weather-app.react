import React, { useState } from 'react'
import SearchField from './components/SearchField'
import CityCard from './components/CityCard'
import TanzaniaExplorer from './components/pages/TzRegions'
import "./App.css"

function App() {
  const [tanzania, setTanzania] = useState(false);
  const [city, setCity] = useState('arusha');
  const exploreMore = () => setTanzania(!tanzania);

  return (
    <>

      <div className="SearchField">
        <button
          onClick={exploreMore}
          id='Explorer'>
          {tanzania ? "continuer to weather" : "explore more about Tz"}
        </button>
        {tanzania? "":<SearchField setCity={setCity} />}
      </div>
      
      <div className="cityCard" style={{display: tanzania? "none" : "block"}}>
            <CityCard  name={city}/>
      </div>
      <div className="explore" style={{display: tanzania? "block" : "none"}}>
        <TanzaniaExplorer />
      </div>
      
    </>
  )
}

export default App