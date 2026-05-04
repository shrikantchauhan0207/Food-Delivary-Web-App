// Header component: hero section with title, description, and CTA button
import React from 'react'
import './Header.css'
function Header() {
  return (
    <div className='header'>
      <div className="header-content">
        <h2>Order your favourite food here</h2>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ad sunt aspernatur velit quisquam aliquid libero, asperiores ullam corrupti? Facilis cum maiores quia iure porro unde magni debitis, doloremque incidunt repellat?
        </p>
        <button>View Menu</button>
      </div>
    </div>
  )
}

export default Header
