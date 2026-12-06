import React from 'react'
import classes from './Pagination.module.css'
const Pagination = ({currentPage,setPage,totalPages}) => {
    if(totalPages <= 1)return null
    function handlePrev(){
        if(currentPage !== 1){
            setPage(page=>page - 1)
        }
    }
    function handleNext(){
        if(currentPage !== totalPages){
            setPage(page=>page + 1)
        }
    }
  return (
    <nav className={classes.pagination} aria-label="Pagination">
      <button className={classes.btnPrev} onClick={handlePrev} disabled={currentPage === 1} aria-label="Previous page">
        Prev
      </button>
      <span className={classes.pageCount} aria-live="polite">
        {currentPage} of {totalPages}
      </span>
      <button className={classes.btnNext} onClick={handleNext} disabled={currentPage === totalPages} aria-label="Next page">
        Next
      </button>
    </nav>
  )
}

export default Pagination
