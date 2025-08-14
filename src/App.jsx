import { useEffect } from "react"
import { useState } from "react"
import { getWeatherBackground, popularCities } from "./utils/weatherUtils"
import WeatherDisplay from "./components/WeatherDisplay"
import LoadingSpinner from "./components/LoadingSpinner"
import ErrorMessage from './components/ErrorMessage'
import SearchBar from "./components/SearchBar"
import PopularCities from "./components/PopularCities"
import WeatherDetails from "./components/WeatherDetails"
import './styles/base.css'


const API_KEY = import.meta.env.VITE_MYWEATHER_API_KEY

function App() {
  const [weatherData, setWeatherData] =useState(null)
  const [loading, setLoading] = useState(false)
  const [searchCity, setSearchCity] = useState('Mumbai')
  const [error, setError] = useState('')

  const fetchWeatherData = async (city) => {
    setLoading(true) 
    try{
const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
console.log(response)
if(!response.ok) {
  throw new Error(response.statusText)
  
  
  }


  const data = await response.json()
  console.log(data)
  setWeatherData(data)
} catch(err) {
  setError(err.message)
  setWeatherData(null) 
} finally {
  setLoading(false)
}
  }


  useEffect(() => {
    fetchWeatherData(searchCity)
  },[])

  const handleSearch=(e) => {
    e.preventDefault()
    if(searchCity.trim()){
      fetchWeatherData(searchCity.trim())
    }
  }

  const handleCitySelect = (city) => {
    setSearchCity(city)
    fetchWeatherData(city)
  }

  const currentBackground = weatherData
  ? getWeatherBackground(weatherData.weather[0].main)
  : getWeatherBackground('default')
  console.log (currentBackground)
  return (
    <div
      className='weather-app'
       style={{backgroundImage: `url(${currentBackground})` }}

      >
        {/*left side*/}

        <div className='main-weather'>
          <div className='app-title'>window.weather</div>

          {loading && <LoadingSpinner />}

          {error && <ErrorMessage message={error} />}

          { 
            weatherData && !loading && (
              <WeatherDisplay weatherData={weatherData} />
            )
          }
          </div>

          {/* right side - search and details */}

          <div className="sidebar">
            {/*search section*/}
            <SearchBar
            searchCity={searchCity}
            setSearchCity={setSearchCity}
            handleSearch={handleSearch}
            />
{/*popular cities*/}
<PopularCities
cities={popularCities}
onCitySelect={handleCitySelect}
/>

{/*weather details*/}

{weatherData && <WeatherDetails weatherData={weatherData}/>}

          </div>
    </div>
  )
}


export default App