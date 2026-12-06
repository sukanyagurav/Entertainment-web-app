import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from './Home'

vi.mock('../Carousel/Carousel', () => ({
  default: ({ genreName, type, onQueryStateChange }) => {
    const key = `${type}:${genreName}`
    return (
      <>
        <button
          type="button"
          onClick={() => onQueryStateChange(key, { failed: true, hasData: false, settled: true })}
        >
          Fail {type} {genreName}
        </button>
        <button
          type="button"
          onClick={() => onQueryStateChange(key, { failed: false, hasData: true, settled: true })}
        >
          Succeed {type} {genreName}
        </button>
      </>
    )
  },
}))

describe('Home API failures', () => {
  it('shows one shared error after all eight carousel requests fail', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )

    expect(screen.queryByRole('heading', { name: 'Something went wrong' })).not.toBeInTheDocument()

    screen.getAllByRole('button', { name: /^Fail/ }).forEach(button => fireEvent.click(button))

    expect(screen.getByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument()
    expect(screen.getAllByRole('alert')).toHaveLength(1)
    expect(screen.queryByText(/Some content couldn’t be loaded/)).not.toBeInTheDocument()
  })

  it('shows only one shared notice for a partial failure', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', { name: 'Fail movie now_playing' }))
    screen.getAllByRole('button', { name: /^Succeed/ }).forEach(button => fireEvent.click(button))

    expect(screen.getByRole('alert')).toHaveTextContent('Some content couldn’t be loaded.')
    expect(screen.getAllByRole('alert')).toHaveLength(1)
    expect(screen.queryByRole('button', { name: 'Fail movie now_playing' })).not.toBeInTheDocument()
  })
})
