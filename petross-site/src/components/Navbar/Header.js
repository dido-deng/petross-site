
import React from 'react'
import './Navbar.css'

export const Header = () => {
  return (
    <div className="header">
      <img src="/assets/logo.png" alt="Logo" className="logo" />
      <h1 className="header-title">Petross Energy</h1>
      <nav className="navbar">
        
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#vision">Vision</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#leadership">Leadership</a></li>
          <li><a href="#hse">HSE</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </div>
  )
}
