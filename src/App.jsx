import React, { useState} from 'react'
import Input from './components/Input'
import Button from './components/Button'
import Result from './components/Result'
import axios from 'axios'


const App = () => {

  const API_KEY = "be09c981ada8150aba060a908edf8c62";

  const [city, setCity] = React.useState('')
  const [result, setResult] = React.useState(null)
  const [error, setError] = React.useState(null)
  const [loading, setLoading] = React.useState(false)

  const getWeather = async () => {
   
    try {
      setLoading(true)  
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setResult(response.data);
    } catch (error) {
      setError("City not found!");
    } finally {
      setLoading(false);
    }
  }

  console.log(result)

  return (
    <div className="flex flex-col justify-center items-center align-center m-auto bg-gradient-to-r from-blue-400 to-indigo-500 min-h-screen text-2xl text-white">
      <h1 className="text-4xl font-bold mb-5">⛅ Weather App</h1>
      <p className="text-2xl">🏙️ Search City</p>
      <div className="flex flex-col md:flex-row justify-center items-center mt-10">
        <Input value={city} onChange={(e) =>{setCity(e.target.value), setError(null)}} />
        <Button onClick={getWeather} buttonName={loading ? "Loading..." : "Get Weather"} />
      </div>
      {error && <p className="text-red-500 mt-5">{error}</p>}
      {
       loading && (
        <div className="flex justify-center items-center mt-5">
          <div className='loader border-t-4 border-blue-800 rounded-full animate-spin w-12 h-12'></div>
        </div>
      )
      }
      {result && <Result 
        city={result.name} 
        temp={result.main.temp + " °C"} 
        country={result.sys.country} 
        icon={<img src={`http://openweathermap.org/img/wn/${result.weather[0].icon}@2x.png`} alt="Weather Icon" />} 
        humidity={result.main.humidity + " %"} 
        max_temp={result.main.temp_max + " °C"} 
        min_temp={result.main.temp_min + " °C"} 
        wind_speed={result.wind.speed + " m/s"}
        cloud={result.weather[0].description} />}
    </div>
  );
}

export default App
