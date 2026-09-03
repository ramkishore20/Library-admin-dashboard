import React from 'react'

function Header({setShowAddBookForm}) {
  return ( 
    <div className='headerContainer'>
      <div className='adminContainer'>
        <h1>Admin DashBoard</h1>
      </div>
      <div className='headerBtn'>
        <button onClick={() => setShowAddBookForm(true)}>Add Book</button>
      </div>
    </div>
  )
}

export default Header
