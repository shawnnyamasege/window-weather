import rainBg from '../assets/rain-drops.png'
import clearBg from '../assets/clear-sunny-1.png'
import cloudyBg from '../assets/cloudy-1.png'
import snowBg from '../assets/snowy-1.png'
import thunderstormBg from '../assets/thunderstorm-1.png'
import mistBg from '../assets/mist-1.png'

export const WeatherBackgrounds = {
    rain: rainBg,
    clear: clearBg,
    clouds: cloudyBg,
    snow: snowBg,
    thunderstorm: thunderstormBg,
    drizzle: rainBg,
    mist: mistBg,
    default: cloudyBg
}

export const getWeatherBackground = (weatherMain) => {
    const condition = weatherMain.toLowerCase()

    if(condition.includes('rain')) return WeatherBackgrounds.rain
    if(condition.includes('clear')) return WeatherBackgrounds.clear
    if(condition.includes('cloud')) return WeatherBackgrounds.clouds
    if(condition.includes('snow')) return WeatherBackgrounds.snow
    if(condition.includes('thunderstorm')) return WeatherBackgrounds.thunderstorm
    if(condition.includes('drizle')) return WeatherBackgrounds.drizzle
    if(condition.includes('mist')|| condition.includes('fog')) return WeatherBackgrounds.mist


    return WeatherBackgrounds.default
}

export const popularCities = [
    'Nairobi',
    'Manchester',
    'New York',
    'Mumbai',
    'Delhi',
    'Kampala'
]