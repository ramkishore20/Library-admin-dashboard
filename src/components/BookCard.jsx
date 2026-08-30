import React from 'react'

function BookCard() {
  return (
    
      <div className='cardContainer'>
        <div>
            <p>Book Name: Book1</p>
        </div>
        <div>
            <p>ISBN Number: 235653</p>
        </div>
        <div>
            <p>Publication Date: 2026-12-2</p>
        </div>
        <div className='innerContainer'>
            <div>
                <button className='showBtn'>Show More</button>
            </div>
            <div className='btnContainer'>
                <div>
                    <button>Edit</button>
                </div>
                <div>
                    <button>Delete</button>
                </div>
            </div>
        </div>
      </div>

  )
}

export default BookCard
