import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import MovieInformation from './MovieInformation'

const movieQuery = vi.hoisted(() => vi.fn())
const recommendationsQuery = vi.hoisted(() => vi.fn())
const dispatchSpy = vi.hoisted(() => vi.fn())

vi.mock('react-redux', () => ({ useDispatch: () => dispatchSpy }))
vi.mock('../services/currentGenre', () => ({
  selectGenre: id => ({ type: 'genre/select', payload: id }),
}))
vi.mock('../services/movies', () => ({
  useGetMovieQuery: (...args) => movieQuery(...args),
  useGetRecommendationsQuery: (...args) => recommendationsQuery(...args),
}))
vi.mock('../MovieImage/MovieImage', () => ({
  default: ({ alt }) => <img alt={alt || 'Title artwork'}/>,
}))
vi.mock('../Rating/Rating', () => ({ default: () => <span>Rating</span> }))
vi.mock('../Movie/Movie', () => ({ default: () => <div>Recommendation title</div> }))
vi.mock('./WatchProviders', () => ({ default: () => <div>Provider data</div> }))

const movieData = {
  original_title: 'Example Movie',
  release_date: '2025-01-01',
  vote_average: 7,
  spoken_languages: [],
  videos: { results: [] },
  genres: [{ id: 28, name: 'Action & Adventure' }],
  credits: { cast: [] },
  overview: 'An example.',
}

describe('MovieInformation', () => {
  beforeEach(() => {
    movieQuery.mockReturnValue({ data: movieData, isFetching: false, error: undefined, refetch: vi.fn() })
    recommendationsQuery.mockReturnValue({
      currentData: { results: [], total_pages: 0 },
      isFetching: false,
      error: undefined,
      refetch: vi.fn(),
    })
  })

  it('links a genre using its TMDB id so the filter survives reloads', () => {
    render(
      <MemoryRouter initialEntries={['/movie/123']}>
        <Routes><Route path="/:type/:id" element={<MovieInformation/>}/></Routes>
      </MemoryRouter>
    )

    const genreLink = screen.getByRole('link', { name: 'Action & Adventure' })
    expect(genreLink).toHaveAttribute('href', '/movie/genre/action_and_adventure?genreId=28')
    fireEvent.click(genreLink)
    expect(dispatchSpy).toHaveBeenCalledWith({ type: 'genre/select', payload: 28 })
  })

  it('shows a retry action when title details fail', () => {
    const refetch = vi.fn()
    movieQuery.mockReturnValue({ data: undefined, isFetching: false, error: true, refetch })

    render(
      <MemoryRouter initialEntries={['/movie/123']}>
        <Routes><Route path="/:type/:id" element={<MovieInformation/>}/></Routes>
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(refetch).toHaveBeenCalledOnce()
  })
})
