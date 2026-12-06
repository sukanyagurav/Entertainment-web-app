import React, { useEffect, useRef } from 'react'
import classes from './MovieInformatio.module.css'
import { useParams,useLocation,Link } from 'react-router-dom'
import { useGetMovieQuery,useGetRecommendationsQuery } from '../services/movies'
import loadingImg from '../../assets/Spinner@1.25x-1.0s-200px-200px (1).svg'
import Rating from '../Rating/Rating'
import noMovieFound from '../../assets/no image found.jpg'
import MovieImage from '../MovieImage/MovieImage'
import { selectGenre } from '../services/currentGenre'
import { useDispatch } from 'react-redux'
import Movie from '../Movie/Movie'
import { useState } from 'react'
import WatchProviders from './WatchProviders'
import Pagination from '../Pagination/Pagination'

const MovieInformation = () => {

  const castRef = useRef(null)
  const trailerDialogRef = useRef(null)
  const path = useLocation()
  const searchTermValidation=path.pathname.split('/')[1]
  const dispatch = useDispatch()
  let type =''
  if(searchTermValidation === 'movie'){
    type='movie'
  }
  else if(searchTermValidation === 'tv'){
    type='tv'
  }
  const [isOpen,setIsOpen] =useState(false)
  const {id} = useParams()
  const recommendationsKey = `${type}:${id}`
  const [recommendationsState,setRecommendationsState] = useState({ key: '', page: 1 })
  const recommendationsPage = recommendationsState.key === recommendationsKey
    ? recommendationsState.page
    : 1
  const setRecommendationsPage = nextPage => {
    setRecommendationsState(previous => {
      const currentPage = previous.key === recommendationsKey ? previous.page : 1
      return {
        key: recommendationsKey,
        page: typeof nextPage === 'function' ? nextPage(currentPage) : nextPage,
      }
    })
  }
  const {
    data,
    isFetching,
    error,
    refetch: refetchMovie,
  } = useGetMovieQuery({type,id},{skip:!id || !type})
  const {
    currentData: recommendations,
    isFetching: isRecommendationsFetching,
    error: recommendationsError,
    refetch: refetchRecommendations,
  } = useGetRecommendationsQuery(
    {type,movie_id:id,list:'recommendations',page:recommendationsPage},
    {skip:!id || !type}
  )
  const topCast = (data?.credits?.cast || [])
    .filter(actor=>actor.known_for_department === 'Acting')
    .sort((a,b)=>b.popularity - a.popularity)
    .slice(0,8)
    .filter(actor=>actor.profile_path)

  useEffect(() => {
    const dialog = trailerDialogRef.current
    if(isOpen && dialog && !dialog.open){
      dialog.showModal()
    }
  }, [isOpen])

  if(error){
    return (
      <p role="alert" style={{textAlign:'center'}}>
        Could not load this title. <button type="button" onClick={refetchMovie}>Try again</button>
        {' '}<Link to="/">Go home</Link>
      </p>
    )
  } 
  if(isFetching){
    return <div role="status" aria-busy="true"><span className="visually-hidden">Loading title…</span><img src={loadingImg} alt="" style={{width:'60px',height:'60px',marginInline:'auto'}}/></div>
  }
  if(!data){
    return <p role="status">No title details were found.</p>
  }
 
  function scrollCast(direction){
    const castList = castRef.current
    if(!castList) return

    const maxScroll = castList.scrollWidth - castList.clientWidth
    if(direction < 0 && castList.scrollLeft <= 0){
      castList.scrollTo({left:maxScroll,behavior:'smooth'})
      return
    }
    if(direction > 0 && castList.scrollLeft >= maxScroll - 1){
      castList.scrollTo({left:0,behavior:'smooth'})
      return
    }

    castList.scrollBy({left:direction * 300,behavior:'smooth'})
  }
 
  return (
    <>
  <article className={classes.movieInfoContainer}>
        <Link
          className={`${classes.backLink} uiTooltip`}
          data-tooltip="Back"
          data-tooltip-position="below"
          aria-label="Back"
          to={path.state?.from || '/'}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5m0 0 7 7m-7-7 7-7" />
          </svg>
        </Link>
        <MovieImage
          frameClassName={classes.movieImageFrame}
          className={classes.movieImage}
          src={data?.poster_path ? `https://image.tmdb.org/t/p/w500${data?.poster_path}` : noMovieFound}
          alt={(type==='movie') ? data?.original_title : data?.original_name}
        />
        <div className={classes.movieContent}>
          <h2>{(type==='movie') ? data.original_title : data.original_name} ({(type==='movie') ? data.release_date?.split('-')[0] : data.first_air_date?.split('-')[0]})</h2>
          <span className={classes.tagLine}>{data?.tagline}</span>
         
          <ul className={classes.movie_stat}>
            <li><Rating rating={data?.vote_average}/> </li>
            { data?.runtime && <li><h6>{data?.runtime}min</h6></li>}
            {data?.number_of_seasons && <li><h6>{data.number_of_seasons > 1 ? 'Seasons' : 'Season'}: {data.number_of_seasons}</h6></li>}
            {data?.spoken_languages?.[0]?.name && <li><h6>{data.spoken_languages[0].name}</h6></li>}
          </ul>
          <ul className={`${classes.links} ${classes.mediaActions}`}>
            <li className="uiTooltip" data-tooltip="Trailer">
              <button
                className={classes.primaryAction}
                onClick={()=>setIsOpen(true)}
                disabled={!data?.videos?.results?.some(video => video.site === 'YouTube' && video.type === 'Trailer' && video.key)}
                aria-label="Trailer"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M7 4v4m5-4v4m5-4v4M7 16v4m5-4v4m5-4v4M3 9h18m-18 6h18" />
                </svg>
              </button>
            </li>
            <li className="uiTooltip" data-tooltip="Website">
              <a
                className={classes.secondaryAction}
                href={data?.homepage || undefined}
                target="_blank"
                rel="noreferrer"
                aria-disabled={!data?.homepage}
                tabIndex={data?.homepage ? undefined : -1}
                aria-label="Website"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <path d="M10 13.5a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7m2.7 5.4a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7" />
                </svg>
              </a>
            </li>
          </ul>
          <p className={classes.headings}>Overview:</p>
          <p className={classes.description}>{data?.overview}</p>
          <p className={classes.headings}>Genre</p>
          <ul className={classes.movie_genres}>
          {(data?.genres || []).map(genre=>(
              <li key={genre.id}>
                <Link
                  to={`/${type}/genre/${genre.name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')}?genreId=${genre.id}`}
                  onClick={()=>dispatch(selectGenre(genre.id))}
                >
                  {genre.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className={classes.headings}>Top Cast:</p>
            {topCast.length > 0 ? <div className={classes.castCarousel}>
            <button
              className={`${classes.castArrowLeft} railArrow`}
              onClick={()=>scrollCast(-1)}
              aria-label="Scroll cast left"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M19 12H5m0 0 7 7m-7-7 7-7" />
              </svg>
            </button>
            <ul className={classes.movie_cast} ref={castRef}>
            {topCast.map(actor=>(<li key={actor.id}>
              <Link to={`/actors/${actor.id}`}>
                <img src={`https://image.tmdb.org/t/p/w500${actor.profile_path}`}  loading='lazy' className={classes.actor__image}/>
                    <span>{actor.name ? actor.name : actor.original_name}</span>
                </Link>
              </li>))}
            </ul>
            <button
              className={`${classes.castArrowRight} railArrow`}
              onClick={()=>scrollCast(1)}
              aria-label="Scroll cast right"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14m0 0-7-7m7 7-7 7" />
              </svg>
            </button>
          </div> : <p>No cast</p>}
        </div>
      
    </article>
    <WatchProviders type={type} id={id}/>
    <section className="CommonContainer" aria-labelledby="recommendations-heading">
            <h3 className="headings" id="recommendations-heading">You may also like</h3>
            {isRecommendationsFetching && !recommendations && (
              <p role="status">Loading recommendations…</p>
            )}
            {recommendationsError && (
              <p role="alert">
                Could not load recommendations.{' '}
                <button type="button" onClick={refetchRecommendations}>Try again</button>
              </p>
            )}
            {!isRecommendationsFetching && !recommendationsError && recommendations?.results?.length > 0 && (
              <>
                <div className="movieContainer">
                  {recommendations.results.map((item,index)=>(
                    <Movie key={`${item.media_type || type}-${item.id}`} item={item} type={type} isPriority={index === 0}/>
                  ))}
                </div>
                <Pagination
                  currentPage={recommendationsPage}
                  setPage={setRecommendationsPage}
                  totalPages={recommendations.total_pages}
                />
              </>
            )}
            {!isRecommendationsFetching && !recommendationsError && recommendations && !recommendations.results?.length && (
              <p role="status">Sorry, nothing was found.</p>
            )}
    </section>
  {isOpen &&
        <dialog
          ref={trailerDialogRef}
          className="modal"
          aria-label="Movie trailer"
          onCancel={event => {
            event.preventDefault()
            setIsOpen(false)
          }}
          onClose={() => setIsOpen(false)}
        >
          <button type="button" onClick={() => trailerDialogRef.current?.close()} className="close" autoFocus aria-label="Close trailer">Close</button>
          <iframe title="Trailer" src={`https://www.youtube.com/embed/${data.videos.results.find(video => video.site === 'YouTube' && video.type === 'Trailer' && video.key)?.key}`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/>
        </dialog>
  }
    </>
  
  )
}

export default MovieInformation
