import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Главная</Link>
      <Link to="/about">О нас</Link>
      <Link to="/catalog">Каталог</Link>
    </nav>
  )
}

export default Navbar
