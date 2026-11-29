import React from 'react'

const Button = ({event= ()=>{}, text, fontSize , height = 70, width = 80}) => {
  return (
    <button className={`bg-[#0b1f3a] px-6 py-3 w-${width} h-${height} rounded-3xl text-4xl shadow-md shadow-[#0b1f3a]/30 active:translate-y-1 transition-all hover:shadow-xl opacity-90 text-white`}   onClick={event}>{text}</button>
  )
}

export default Button