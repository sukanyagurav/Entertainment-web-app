import React, { useCallback, useState } from 'react'
import Carousel from '../Carousel/Carousel'
import ApiError from '../Error/ApiError'
import errorClasses from '../Error/ApiError.module.css'

const carousels = [
  { heading_name: 'Now Playing', genreName: 'now_playing', tag: 'movie', type: 'movie', isPriority: true },
  { heading_name: 'Popular', genreName: 'popular', tag: 'movie', type: 'movie' },
  { heading_name: 'Top Rated', genreName: 'top_rated', tag: 'movie', type: 'movie' },
  { heading_name: 'Upcoming', genreName: 'upcoming', tag: 'movie', type: 'movie' },
  { heading_name: 'Top Rated', genreName: 'top_rated', tag: 'TV series', type: 'tv' },
  { heading_name: 'Popular', genreName: 'popular', tag: 'TV series', type: 'tv' },
  { heading_name: 'On The Air', genreName: 'on_the_air', tag: 'TV series', type: 'tv' },
  { heading_name: 'Airing Today', genreName: 'airing_today', tag: 'TV series', type: 'tv' },
]

const carouselIds = carousels.map(({ type, genreName }) => `${type}:${genreName}`)

const Home = () => {
  const [queryStates, setQueryStates] = useState({})
  const reportQueryState = useCallback((key, state) => {
    setQueryStates(previous => {
      const current = previous[key]
      if (
        current?.failed === state.failed
        && current?.hasData === state.hasData
        && current?.settled === state.settled
      ) {
        return previous
      }
      return { ...previous, [key]: state }
    })
  }, [])

  const allRequestsSettled = carouselIds.every(key => queryStates[key]?.settled)
  const allRequestsFailed = allRequestsSettled && carouselIds.every(key =>
    queryStates[key]?.failed && !queryStates[key]?.hasData
  )
  const hasRequestFailure = allRequestsSettled && carouselIds.some(key => queryStates[key]?.failed)

  if (allRequestsFailed) {
    return <ApiError onRetry={() => window.location.reload()} />
  }

  return (
    <div style={{padding:'2rem 1rem',display:'flex',flexDirection:'column',gap:'3rem'}}>
      {hasRequestFailure && (
        <div className={errorClasses.notice} role="alert">
          <span>Some content couldn’t be loaded. Please try again.</span>
          <button
            className={errorClasses.notice__retry}
            type="button"
            onClick={() => window.location.reload()}
          >
            Try again
          </button>
        </div>
      )}
      {carousels.map(carousel => {
        const key = `${carousel.type}:${carousel.genreName}`
        const state = queryStates[key]
        if (state?.settled && state.failed && !state.hasData) return null

        return (
          <Carousel
            key={key}
            {...carousel}
            onQueryStateChange={reportQueryState}
          />
        )
      })}
    </div>
  )
}

export default Home
