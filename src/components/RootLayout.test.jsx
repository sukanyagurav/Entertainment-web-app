import React from 'react'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import RootLayout from './RootLayout'

vi.mock('./NavBar/NavBar', () => ({ default: () => <div>Navigation</div> }))

describe('RootLayout', () => {
  it('renders the shared footer and provides a skip link to route content', () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})

    render(
      <MemoryRouter>
        <Routes>
          <Route element={<RootLayout/>}>
            <Route path="/" element={<p>Route content</p>}/>
          </Route>
        </Routes>
      </MemoryRouter>
    )

    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main-content')
    expect(screen.getByText('Route content')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Footer navigation' })).toBeInTheDocument()
    scrollTo.mockRestore()
  })
})
