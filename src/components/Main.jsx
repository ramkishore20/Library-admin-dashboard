import React from "react";
import BookCard from "./BookCard";
import AddBookForm from "./AddBookForm";

function Main({books,showAddBookForm,setShowAddBookForm,addBook,deleteBook,editBook}) {
  return (
    <>
      <div className="mainContainer">
        {books.map((book) => (<BookCard book={book} deleteBook={deleteBook} key={book.id} editBook={editBook}/>))}
      </div>
      {
        showAddBookForm && 
        (<div className="form-overlay">
        <AddBookForm 
        setShowAddBookForm={setShowAddBookForm}
         addBook={addBook}/>
      </div>)
      }
      
    </>
  );
}

export default Main;
