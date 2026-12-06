import React, { useEffect, useState } from 'react'
import { FaHome } from 'react-icons/fa'
import logo from '../../assets/logo.svg'
import { NavLink,Link } from 'react-router-dom'
import classes from './NavBar.module.css'
import SearchInput from '../SearchInput/SearchInput'

const THEME_STORAGE_KEY = 'entertainment-theme'

const readThemePreference = () => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark'
  } catch (error) {
    console.error('Could not read the saved theme preference.', error)
    return 'dark'
  }
}

const NavBar = () => {
  const [theme, setTheme] = useState(readThemePreference)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch (error) {
      console.error('Could not save the theme preference.', error)
    }
  }, [theme])

  return (
    <div className={classes.nav}>
        <Link to="/">

        <img src={logo} alt="entertainment logo"/>
        </Link>
        <nav aria-label="Main navigation">
            <NavLink to='/' end aria-label="Home" title="Home" className={({isActive})=> isActive ? classes.active : undefined }>
              <FaHome aria-hidden="true"/>
              <span>Home</span>
            </NavLink>
            <NavLink to='/movie' aria-label="Movies" title="Movies" className={({isActive})=> isActive ? classes.active : undefined }>
              <svg aria-hidden="true" fill="currentColor" width="1em" height="1em" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M16.956 0H3.044A3.044 3.044 0 0 0 0 3.044v13.912A3.044 3.044 0 0 0 3.044 20h13.912A3.044 3.044 0 0 0 20 16.956V3.044A3.044 3.044 0 0 0 16.956 0ZM4 9H2V7h2v2Zm-2 2h2v2H2v-2Zm16-2h-2V7h2v2Zm-2 2h2v2h-2v-2Zm2-8.26V4h-2V2h1.26a.74.74 0 0 1 .74.74ZM2.74 2H4v2H2V2.74A.74.74 0 0 1 2.74 2ZM2 17.26V16h2v2H2.74a.74.74 0 0 1-.74-.74Zm16 0a.74.74 0 0 1-.74.74H16v-2h2v1.26Z"></path></svg>
              <span>Movies</span>
            </NavLink>
            <NavLink to='/tv' aria-label="TV series" title="TV series" className={({isActive})=> isActive ? classes.active : undefined }>
              <svg aria-hidden="true" fill="currentColor" width="1em" height="1em" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M20 4.481H9.08l2.7-3.278L10.22 0 7 3.909 3.78.029 2.22 1.203l2.7 3.278H0V20h20V4.481Zm-8 13.58H2V6.42h10v11.64Zm5-3.88h-2v-1.94h2v1.94Zm0-3.88h-2V8.36h2v1.94Z"></path></svg>
              <span>TV</span>
            </NavLink>
        </nav>
        <div className={classes.searchActions}>
          <SearchInput/>
          <button
            type="button"
            className={classes.themeToggle}
            onClick={() => setTheme(current => current === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-pressed={theme === 'light'}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☼' : '◐'}</span>
          </button>
        </div>
    </div>
  )
}

export default NavBar
