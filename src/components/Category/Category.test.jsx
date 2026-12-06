import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import Category from './Category'

const dispatchSpy = vi.hoisted(() => vi.fn())

vi.mock('react-redux', () => ({ useDispatch: () => dispatchSpy }))
vi.mock('../services/currentGenre', () => ({
  selectGenre: id => ({ type: 'genre/select', payload: id }),
}))

describe('Category', () => {
  it('keeps the TMDB genre id in the browse URL for direct loads', async () => {
    const router = createMemoryRouter([
      {
        path: '/movie',
        element: <Category/>,
        loader: () => ({ genres: [{ id: 28, name: 'Action & Adventure' }] }),
      },
    ], { initialEntries: ['/movie'] })

    render(<RouterProvider router={router}/>)

    const genreLink = await screen.findByRole('link', { name: 'Action & Adventure' })
    expect(genreLink).toHaveAttribute('href', '/movie/genre/action_and_adventure?genreId=28')
    fireEvent.click(genreLink)
    expect(dispatchSpy).toHaveBeenCalledWith({ type: 'genre/select', payload: 28 })
  })
})
