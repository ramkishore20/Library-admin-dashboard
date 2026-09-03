import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { getBooks, addBook, deleteBook, editBook } from "./slices/bookSlice";
import axios from "axios";

function App() {
  const dispatch = useDispatch();
  const books = useSelector((state) => state.book.books);
  const [showAddBookForm, setShowAddBookForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const fetchBooks = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get("Books");
      dispatch(getBooks(response.data));
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const addBookHandler = async (bookData) => {
    try {
      const response = await axios.post("Books", {
        bookName: bookData.bookName,
        isbn: bookData.isbn,
        publicationDate: bookData.publicationDate,
        authorName: bookData.authorName,
        dateOfBirth: bookData.dateOfBirth,
        biography: bookData.biography,
      });
      console.log(response);
      dispatch(addBook(response.data));
    } catch (error) {
      console.log(error);
    }
  };

  const editBookHandler = async (bookData) => {
    try {
      await axios.put(`Books/${bookData.bookId}`, {
        bookName: bookData.bookName,
        isbn: bookData.isbn,
        publicationDate: bookData.publicationDate,
        authorName: bookData.authorName,
        dateOfBirth: bookData.dateOfBirth,
        biography: bookData.biography,
      });
      dispatch(editBook(bookData));
    } catch (error) {
      console.log(error);
    }
  };

  const deleteBookHandler = async (bookId) => {
    try {
      const response = await axios.delete(`Books/${bookId}`);
      dispatch(deleteBook(bookId));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);
  return isLoading ? (
    <>
      <div>
        <p>Loading Please wait...</p>
      </div>
    </>
  ) : (
    <>
      <div className="appContainer">
        <Header setShowAddBookForm={setShowAddBookForm} />
        <Main
          books={books}
          showAddBookForm={showAddBookForm}
          setShowAddBookForm={setShowAddBookForm}
          addBook={addBookHandler}
          deleteBook={deleteBookHandler}
          editBook={editBookHandler}
        />
      </div>
    </>
  );
}

export default App;
