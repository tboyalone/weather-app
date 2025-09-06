import React from 'react'

const Input = ({value, onChange}) => {



  return (
    <div className="flex justify-center mt-10">
      <input type="text" value={value} name="search" className="p-2 border border-gray-300 rounded w-80" placeholder="Search for a city name..." onChange={onChange} />
    </div>
  )
}

export default Input
