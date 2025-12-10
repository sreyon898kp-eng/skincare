//Components/navba.jsx

import React from 'react'
import { NavLink } from 'react-router-dom'
function navba() {
  return (
    <div className='w-full h-[150px] bg-black text-white text-4xl p-3 flex justify-center items-center'>
      <nav className='flex justify-center items-center gap-4'>
        <ul className='list-none flex gap-5'>
          <li>
            <NavLink to="/" className="hover:border-b-4 hover:border-blue-700 hover:pb-5">Home</NavLink>
          </li>
          <li>
            <NavLink to="/menu" className="hover:border-b-4 hover:border-blue-700 hover:pb-5">Menu</NavLink>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default navba