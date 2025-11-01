import React from 'react'
import WeatherIcon from './WeatherIcon'

const WeatherDisplay = ({weather}) => {
  if(!weather) {
    return <div>Loading Weather data.</div>
  }
  return (
    <>
      <h1>Weather Details</h1>
      <span>{weather.name}, {weather.main.temp}, {weather.weather[0].description}</span>
      <WeatherIcon description={weather.weather[0].description}/>
    </>
  )
}

export default WeatherDisplay