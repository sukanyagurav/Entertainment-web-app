import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import Pagination from './Pagination'

describe('Pagination', () => {
  it('disables previous and next at the page boundaries', () => {
    const setPage = vi.fn()
    const { rerender } = render(<Pagination currentPage={1} setPage={setPage} totalPages={3}/>)

    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }))
    expect(setPage).toHaveBeenCalled()

    rerender(<Pagination currentPage={3} setPage={setPage} totalPages={3}/>)
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled()
  })
})
