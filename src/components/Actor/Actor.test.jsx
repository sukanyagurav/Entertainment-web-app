import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Actor from './Actor'

const actorQuery = vi.hoisted(() => vi.fn())

vi.mock('../services/movies', () => ({
  useGetActorsDetailysByIdQuery: (...args) => actorQuery(...args),
}))
vi.mock('../Movie/Movie', () => ({ default: () => <div>Credit</div> }))
vi.mock('../Pagination/Pagination', () => ({ default: () => null }))

describe('Actor page', () => {
  it('offers retry for an actor request failure', () => {
    const refetch = vi.fn()
    actorQuery.mockReturnValue({ data: undefined, isFetching: false, error: true, refetch })

    render(
      <MemoryRouter initialEntries={['/actors/7']}>
        <Routes><Route path="/actors/:id" element={<Actor/>}/></Routes>
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(refetch).toHaveBeenCalledOnce()
  })

  it('renders a safe empty filmography when credits are missing', () => {
    actorQuery.mockReturnValue({
      data: { id: 7, name: 'Example Actor', movie_credits: {}, tv_credits: {} },
      isFetching: false,
      error: undefined,
      refetch: vi.fn(),
    })

    render(
      <MemoryRouter initialEntries={['/actors/7']}>
        <Routes><Route path="/actors/:id" element={<Actor/>}/></Routes>
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: 'Example Actor' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Top Movies' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Top Tv Series' })).toBeInTheDocument()
  })
})
