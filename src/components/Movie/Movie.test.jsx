import React from 'react'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Movie from './Movie'

vi.mock('../MovieImage/MovieImage', () => ({
  default: ({ alt, loading }) => <img alt={alt} loading={loading}/>,
}))

describe('Movie card', () => {
  it('links to the correct movie detail route and lazily loads non-priority artwork', () => {
    render(
      <MemoryRouter>
        <Movie item={{ id: 42, title: 'The Example', poster_path: '/poster.jpg' }} type="movie"/>
      </MemoryRouter>
    )

    expect(screen.getByRole('link')).toHaveAttribute('href', '/movie/42')
    expect(screen.getByRole('img', { name: 'The Example' })).toHaveAttribute('loading', 'lazy')
  })
})
