import React from 'react';

const WeatherIcon = ({ description, isDay = true, size = 50 }) => {
  const iconMap = {
    // Thunderstorm conditions (2xx)
    'thunderstorm with light rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/thunderstorms-day-rain.svg',
    'thunderstorm with rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/thunderstorms-rain.svg',
    'thunderstorm with heavy rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/thunderstorms-extreme-rain.svg',
    'light thunderstorm': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/thunderstorms-day.svg',
    'thunderstorm': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/thunderstorms.svg',
    'heavy thunderstorm': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/thunderstorms-extreme.svg',
    'ragged thunderstorm': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/thunderstorms-extreme.svg',
    'thunderstorm with light drizzle': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/thunderstorms-day-rain.svg',
    'thunderstorm with drizzle': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/thunderstorms-rain.svg',
    'thunderstorm with heavy drizzle': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/thunderstorms-extreme-rain.svg',
    
    // Drizzle conditions (3xx)
    'light intensity drizzle': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/drizzle.svg',
    'drizzle': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/drizzle.svg',
    'heavy intensity drizzle': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/extreme-drizzle.svg',
    'light intensity drizzle rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/drizzle.svg',
    'drizzle rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/drizzle.svg',
    'heavy intensity drizzle rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/extreme-drizzle.svg',
    'shower rain and drizzle': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/rain.svg',
    'heavy shower rain and drizzle': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/extreme-rain.svg',
    'shower drizzle': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/drizzle.svg',
    
    // Rain conditions (5xx)
    'light rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/partly-cloudy-day-rain.svg',
    'moderate rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/rain.svg',
    'heavy intensity rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/extreme-rain.svg',
    'very heavy rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/extreme-rain.svg',
    'extreme rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/extreme-rain.svg',
    'freezing rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/sleet.svg',
    'light intensity shower rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/partly-cloudy-day-rain.svg',
    'shower rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/rain.svg',
    'heavy intensity shower rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/extreme-rain.svg',
    'ragged shower rain': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/extreme-rain.svg',
    
    // Snow conditions (6xx)
    'light snow': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/partly-cloudy-day-snow.svg',
    'snow': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/snow.svg',
    'heavy snow': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/extreme-snow.svg',
    'sleet': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/sleet.svg',
    'light shower sleet': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/sleet.svg',
    'shower sleet': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/sleet.svg',
    'light rain and snow': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/partly-cloudy-day-sleet.svg',
    'rain and snow': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/sleet.svg',
    'light shower snow': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/partly-cloudy-day-snow.svg',
    'shower snow': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/snow.svg',
    'heavy shower snow': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/extreme-snow.svg',
    
    // Atmosphere conditions (7xx)
    'mist': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/mist.svg',
    'smoke': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/smoke.svg',
    'haze': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/haze.svg',
    'sand/dust whirls': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/dust-wind.svg',
    'fog': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/fog.svg',
    'sand': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/dust.svg',
    'dust': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/dust.svg',
    'volcanic ash': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/smoke.svg',
    'squalls': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/wind-alert.svg',
    'tornado': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/tornado.svg',
    
    // Clear conditions (800)
    'clear sky': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/clear-day.svg',
    
    // Cloud conditions (801-804)
    'few clouds: 11-25%': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/partly-cloudy-day.svg',
    'few clouds': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/partly-cloudy-day.svg',
    'scattered clouds: 25-50%': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/partly-cloudy-day.svg',
    'scattered clouds': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/partly-cloudy-day.svg',
    'broken clouds: 51-84%': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/overcast-day.svg',
    'broken clouds': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/overcast-day.svg',
    'overcast clouds: 85-100%': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/overcast.svg',
    'overcast clouds': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/overcast.svg',
    'clouds': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/cloudy.svg',
    'cloudy': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/cloudy.svg',
    'partly cloudy': 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/partly-cloudy-day.svg',
  };

  // Function to get day/night specific icon
  const getTimeSpecificIcon = (baseIcon) => {
    if (!isDay && baseIcon) {
      // Replace day-specific icons with night versions
      return baseIcon
        .replace('clear-day.svg', 'clear-night.svg')
        .replace('partly-cloudy-day', 'partly-cloudy-night')
        .replace('overcast-day', 'overcast-night')
        .replace('thunderstorms-day', 'thunderstorms-night')
        .replace('fog-day', 'fog-night')
        .replace('haze-day', 'haze-night')
        .replace('dust-day', 'dust-night')
        .replace('extreme-day', 'extreme-night');
    }
    return baseIcon;
  };

  // Get the icon URL, with fallback to not-available icon
  const iconUrl = getTimeSpecificIcon(
    iconMap[description?.toLowerCase()] || 
    iconMap[description] || 
    'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/not-available.svg'
  );

  return (
    <img 
      src={iconUrl} 
      alt={description || 'Weather condition'} 
      width={size}
      height={size}
      style={{ width: size, height: size }}
      onError={(e) => {
        // Fallback to not-available icon if image fails to load
        e.target.src = 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/not-available.svg';
      }}
    />
  );
};

export default WeatherIcon;
