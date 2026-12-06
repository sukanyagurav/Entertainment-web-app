import React from 'react'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom'
import Movies from './Movies'

const querySpy = vi.hoisted(() => vi.fn())

vi.mock('react-redux', () => ({
  useSelector: () => ({ genreName: 'popular', searchQuery: '' }),
}))

vi.mock('../services/movies', () => ({
  useGetInitialMoviesQuery: (...args) => querySpy(...args),
}))

vi.mock('../services/currentGenre', () => ({
  selectGenre: genreName => ({ type: 'genre/select', payload: genreName }),
}))
vi.mock('../Movie/Movie', () => ({ default: () => <div>Movie card</div> }))
vi.mock('../Pagination/Pagination', () => ({
  default: ({ currentPage, setPage }) => (
    <button type="button" onClick={() => setPage(currentPage + 1)}>Advance page</button>
  ),
}))

describe('Movies loading state', () => {
  it('reserves the page layout with one skeleton per result slot', () => {
    querySpy.mockReturnValue({
      currentData: undefined,
      error: undefined,
      isFetching: true,
      refetch: vi.fn(),
    })

    render(
      <MemoryRouter initialEntries={['/movie/genre/popular']}>
        <Routes>
          <Route path="/:type/genre/:genre" element={<Movies />} />
        </Routes>
      </MemoryRouter>
    )

    const loadingStatus = screen.getByRole('status')
    expect(loadingStatus).toHaveAttribute('aria-busy', 'true')
    expect(within(loadingStatus).getByText('Loading titles…')).toBeInTheDocument()
    expect(loadingStatus.querySelectorAll('.container_card')).toHaveLength(20)
  })

  it('uses the genre id in the URL and resets pagination when the search changes', async () => {
    querySpy.mockReturnValue({
      currentData: { results: [{ id: 1, title: 'Result' }], total_pages: 10, total_results: 200 },
      error: undefined,
      isFetching: false,
      refetch: vi.fn(),
    })

    render(
      <MemoryRouter initialEntries={['/movie/genre/action_and_adventure?genreId=28']}>
        <Link to="/movie/search/alien">Change query</Link>
        <Routes>
          <Route path="/:type/genre/:genre" element={<Movies/>}/>
          <Route path="/:type/search/:query" element={<Movies/>}/>
        </Routes>
      </MemoryRouter>
    )

    await waitFor(() => {
      expect(querySpy.mock.calls.at(-1)[0]).toMatchObject({ genreName: 28, page: 1 })
    })
    expect(screen.getByText('Genre: Action and adventure')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Advance page' }))
    await waitFor(() => expect(querySpy.mock.calls.at(-1)[0].page).toBe(2))

    fireEvent.click(screen.getByRole('link', { name: 'Change query' }))
    await waitFor(() => {
      expect(querySpy.mock.calls.at(-1)[0]).toMatchObject({
        searchQuery: 'alien',
        page: 1,
      })
    })
  })
})
