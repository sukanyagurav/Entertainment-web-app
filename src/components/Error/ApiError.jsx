import React from 'react'
import { Link } from 'react-router-dom'
import { FaHome, FaRedoAlt } from 'react-icons/fa'
import classes from './ApiError.module.css'

const ApiError = ({ onRetry }) => (
  <section className={classes.error} role="alert" aria-labelledby="api-error-title">
    <span className={classes.error__icon} aria-hidden="true">!</span>
    <h1 className={classes.error__title} id="api-error-title">Something went wrong</h1>
    <p className={classes.error__message}>
      We couldn’t load the content. Please try again later.
    </p>
    <div className={classes.error__actions}>
      <button className={classes.error__retry} type="button" onClick={onRetry}>
        <FaRedoAlt aria-hidden="true"/>
        Try again
      </button>
      <Link className={classes.error__home} to="/">
        <FaHome aria-hidden="true"/>
        Go to Home
      </Link>
    </div>
    <p className={classes.error__tip}>
      <span aria-hidden="true">i</span>
      Tip: Check your internet connection or refresh the page.
    </p>
  </section>
)

export default ApiError
