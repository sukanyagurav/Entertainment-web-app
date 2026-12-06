import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import NavBar from './NavBar'

vi.mock('../SearchInput/SearchInput', () => ({
  default: () => <form aria-label="Search"><input aria-label="Search titles"/></form>,
}))

describe('NavBar', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('toggles between themes and persists the selection', () => {
    render(<MemoryRouter><NavBar/></MemoryRouter>)

    fireEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    expect(localStorage.getItem('entertainment-theme')).toBe('light')

    fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  })
})
