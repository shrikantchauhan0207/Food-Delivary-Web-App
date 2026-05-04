// Footer component: displays company links, contact details, and social icons
import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>

      {/* TOP SECTION */}
      <div className="footer-content">

        {/* LEFT */}
        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, quisquam dolorum harum iste pariatur hic vero adipisci deleniti voluptatum.
          </p>

          <div className='footer-social-icons'>
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>

        {/* CENTER */}
        <div className="footer-content-center">
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="footer-content-right">
          <h2>Get in Touch</h2>
          <ul>
            <li>+1-212-456-7890</li>
            <li>contact@example.com</li>
          </ul>
        </div>

      </div>

      {/* BOTTOM SECTION */}
      <hr />

      <p className='footer-copyright'>
        Copyright 2023 Tomato.com. All rights reserved.
      </p>

    </div>
  )
}

export default Footer