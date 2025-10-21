import React from 'react'
import { Link } from 'react-router-dom';

function Header() {
  return (
    <div className='h-[60px] bg-amber-600 items-center flex justify-around text-white border-b-2 '>
        <h1 className='text-3xl text-white'>logo</h1>
        <nav>
            <ol className='flex gap-10'>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact"> Contact</Link></li>
                <li><Link to="/register">Register</Link></li>
                <li><Link to="/fetch">Fetch</Link></li>
            </ol>
        </nav>
    </div>
  )
}

export default Header