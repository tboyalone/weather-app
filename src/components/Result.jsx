import React from 'react'

const Result = ({temp, city, country, icon, humidity, max_temp, min_temp, wind_speed, cloud}) => {
  return (
    <div className="flex flex-col justify-center align-center mt-10 bg-amber-100 p-10 rounded-lg text-black">
      <p cl className="text-2xl text-center">
        Weather Result
      </p>
      <div className="flex flex-col justify-center mt-10 space-y-1">
        <p className="text-2xl text-center font-bold">
          {city}, {country}
        </p>
        <div className="flex flex-row justify-center items-center space-x-1">
          <p className="text-2xl flex justify-center items-center flex-row">
            {icon}
          </p>
          <div>
            <p className="text-2xl flex justify-center items-center flex-row">
              {temp}
            </p>
            <p className="text-[15px] font-bold flex justify-center items-center flex-row">
              {cloud}
            </p>
          </div>
        </div>
        <div>
          <p className="text-center">
            Humidity: <span>{humidity}</span>
          </p>
          <div className="flex flex-col justify-center items-center space-x-1 my-2">
            <p className="text-[15px] font-bold">Max Temp: {max_temp}</p>
            <p className="text-[15px] font-bold">Min Temp: {min_temp}</p>
          </div>
          <p className="text-2xl text-center">Wind Speed: {wind_speed}</p>
        </div>
      </div>
    </div>
  );
}

export default Result
