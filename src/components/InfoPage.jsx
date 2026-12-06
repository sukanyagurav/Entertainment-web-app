import React from 'react'
import { Link } from 'react-router-dom'
import classes from './InfoPage.module.css'

const pageContent = {
  about: {
    title: 'About this app',
    paragraphs: [
      'Explore movies and television, discover cast and recommendations, and check where titles are available to watch.',
      'Title information and images are provided by TMDB. Streaming availability is provided by JustWatch via TMDB.',
    ],
  },
  privacy: {
    title: 'Privacy',
    paragraphs: [
      'You can browse without creating an account. Recent searches and your streaming region preference are saved in this browser’s local storage.',
      'TMDB processes search and title requests. External links, including streaming-provider links, are governed by the destination service’s privacy policy.',
    ],
  },
}

const InfoPage = ({ page }) => {
  const content = pageContent[page]

  return (
    <article className={classes.page}>
      <h1>{content.title}</h1>
      {content.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <Link to="/">Back to discovery</Link>
    </article>
  )
}

export default InfoPage
