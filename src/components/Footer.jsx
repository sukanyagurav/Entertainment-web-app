import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => (
  <footer>
    <p>Film and television discovery, powered by TMDB.</p>
    <nav aria-label="Footer navigation">
      <Link to="/about">About</Link>
      <Link to="/privacy">Privacy</Link>
      <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer">TMDB</a>
    </nav>
  </footer>
)

export default Footer
