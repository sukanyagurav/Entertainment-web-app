import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaHome } from 'react-icons/fa'
import NavBar from '../NavBar/NavBar'
import Footer from '../Footer.jsx'
import errorIllustration from '../../assets/404-film-error.svg'
import classes from './Error.module.css'

const Error = () => {
  const navigate = useNavigate()

  return (
    <div className='content'>
      <a className="skipLink" href="#main-content">Skip to content</a>
      <header>
        <NavBar/>
      </header>
      <main id="main-content" tabIndex="-1">
        <div className={classes.error}>
          <img
            className={classes.error__illustration}
            src={errorIllustration}
            alt="A film clapperboard and reel beside a 404 sign"
          />
          <h1 className={classes.error__title}>Page <span>not found</span></h1>
          <p className={classes.error__message}>
            Sorry, the page you are looking for doesn’t exist or has been moved.
            Let’s get you back on track!
          </p>
          <div className={classes.error__actions}>
            <Link to='/' className={classes.error__btn + ' ' + classes['error__btn--primary']}>
              <FaHome aria-hidden="true"/>
              Back to Home
            </Link>
            <button
              type='button'
              className={classes.error__btn + ' ' + classes['error__btn--ghost']}
              onClick={() => navigate(-1)}
            >
              <FaArrowLeft aria-hidden="true"/>
              Go Back
            </button>
          </div>
        </div>
      </main>
      <Footer/>
    </div>
  )
}

export default Error