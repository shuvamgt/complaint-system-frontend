import React from 'react'

const Button = ({event= ()=>{}, text}) => {
  return (
    <button className='bg-[#0b1f3a] px-6 py-3 w-30 h-13 rounded-3xl text-lg shadow-md shadow-[#0b1f3a]/30 active:translate-y-1 transition-all hover:shadow-xl opacity-90 text-white font-semibold'   onClick={event}>{text}</button>
  )
}

export default Button