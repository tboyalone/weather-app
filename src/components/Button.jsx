import React from 'react'

const Button = ({onClick, buttonName}) => {
  return (
    <div className="flex justify-center mt-10">
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded hover:cursor-pointer focus:outline-none" onClick={onClick}>{buttonName}</button>
    </div>
  )
}

export default Button
