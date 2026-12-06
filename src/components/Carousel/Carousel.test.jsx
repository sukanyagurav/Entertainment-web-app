import React from 'react'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Carousel from './Carousel'

const querySpy = vi.hoisted(() => vi.fn())

vi.mock('react-redux', () => ({
  useDispatch: () => vi.fn(),
}))

vi.mock('../services/currentGenre', () => ({
  selectGenre: genreName => ({ type: 'genre/select', payload: genreName }),
}))

vi.mock('../services/movies', () => ({
  useGetInitialMoviesQuery: (...args) => querySpy(...args),
}))

describe('Carousel loading', () => {
  beforeEach(() => {
    querySpy.mockReturnValue({
      data: undefined,
      isFetching: false,
      error: undefined,
      refetch: vi.fn(),
    })
  })

  it('starts fetching as soon as the carousel mounts', () => {
    render(
      <MemoryRouter>
        <Carousel heading_name="Popular" type="movie" tag="movie" genreName="popular" />
      </MemoryRouter>
    )

    expect(querySpy).toHaveBeenCalledWith({ type: 'movie', page: 1, genreName: 'popular' })
    expect(querySpy.mock.calls.every(([args]) => args.page === 1)).toBe(true)
  })
})
