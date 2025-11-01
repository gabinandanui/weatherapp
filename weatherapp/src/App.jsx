import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SearchBar from './components/SearchBar'
import WeatherDisplay from './components/WeatherDisplay'

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  // useEffect(() => {
  //   const storedCity = localStorage.getItem('city');
  //   if (storedCity) {
  //     setCity(storedCity);
  //     handleSearch(storedCity);
  //   }
  // }, []);
  useEffect(()=>{
    const storedCity = localStorage.getItem('city');
    if(storedCity){
      setCity(storedCity);
      handleSearch(storedCity);
    }
  }, [])
  async function handleSearch(searchCity) {
    try {
      setLoading(true);
      const data = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=c962f0d96f29f99f8db03d7a697aa147&units=metric`);
      if (!data.ok) {
        throw new Error('City not found');
      }
      const response = await data.json();
      setWeather(response);
      // localStorage.setItem('city', searchCity);
      setError(null); // Clear previous errors
      console.log(response);
    } catch (error) {
      setError(error.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  return (
   <>
    <SearchBar city={city} setCity={setCity} onSearch={handleSearch}/>
    {loading && <div>Loading...</div>}
    {error && <div>Error: {error}</div>}
    {!loading && !error && weather && <WeatherDisplay weather={weather} />}
   </>
  )
}

export default App
