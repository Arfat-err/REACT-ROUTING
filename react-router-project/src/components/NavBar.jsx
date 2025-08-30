import React from 'react'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import { Link, NavLink } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
      <ul>
        <li>
            <NavLink to="/" >Home</NavLink>
        </li>
        <li>
            <NavLink to="/about" >About</NavLink>
        </li>
        <li>
            <NavLink to="/contact" >Contact</NavLink>
        </li>
      </ul>
    </div>
  )
}

export default NavBar
