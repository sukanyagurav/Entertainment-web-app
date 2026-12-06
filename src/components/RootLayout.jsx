import React, { useEffect } from 'react'
import NavBar from './NavBar/NavBar'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer.jsx'

const ScrollToTop = () => {
  const {pathname} = useLocation()

  useEffect(() => {
    window.scrollTo(0,0)
  }, [pathname])

  return null
}

const RootLayout = () => {
  return (
    <div className='content'>
      <ScrollToTop/>
      <a className="skipLink" href="#main-content">Skip to content</a>
      <header>
         <NavBar/>
      </header>
      <main className="page-content" id="main-content" tabIndex="-1">
          <Outlet/>
      </main>
      <Footer/>
    </div>
  )
}

export default RootLayout
