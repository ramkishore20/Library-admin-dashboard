import React, { useState } from "react";
import ShowMoreCard from "./ShowMoreCard";
import { useFormik } from "formik";

function BookCard({ book, deleteBook ,editBook}) {
  const [isEdit, setIsEdit] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const formik = useFormik({
    initialValues: {
      bookId:book.id,
      bookName: book.bookName,
      isbn: book.isbn,
      publicationDate: book.publicationDate,
      authorName:book.authorName,
      dateOfBirth:book.dateOfBirth,
      biography:book.biography
    },
    onSubmit:(values) => {
      console.log(values)
      alert("Saved");
      editBook(values);
      setIsEdit(false);
    }
  });
  return (
    <>
      <div>
        <div className="cardContainer">
          {isEdit ? (
            <>
              <form onSubmit={formik.handleSubmit}>
                <div className="editMainContainer">
                  <div className="editContainer">
                    <p>Book Name: </p>
                    <input
                      type="text"
                      placeholder="Book Tittle"
                      {...formik.getFieldProps("bookName")}
                    />
                  </div>
                  <div className="editContainer">
                    <p>ISBN Num:</p>

                    <input
                      type="number"
                      placeholder="ISBN Number"
                      {...formik.getFieldProps("isbn")}
                    />
                  </div>
                  <div className="editContainer">
                    <p>Publication Date:</p>
                    <input
                      type="date"
                      {...formik.getFieldProps("publicationDate")}
                    />
                  </div>
                </div>
                <div className="saveBtn">
                  <button type='submit'>Save</button>
                </div>
                
              </form>
            </>
          ) : (
            <>
              <div>
                <p>Book Name: {book.bookName}</p>
              </div>
              <div>
                <p>ISBN Number: {book.isbn}</p>
              </div>
              <div>
                <p>Publication Date: {book.publicationDate}</p>
              </div>
            </>
          )}

          <div className="innerContainer">
            <div>
              {isClicked ? (
                <button className="showBtn" onClick={() => setIsClicked(false)}>
                  Show Less
                </button>
              ) : (
                <button className="showBtn" onClick={() => setIsClicked(true)}>
                  Show More
                </button>
              )}
            </div>
            <div className="btnContainer">
              {!isEdit &&
                <div>
                  <button onClick={() => setIsEdit(true)}>Edit</button>
                </div>
              
              }
              {
                !isEdit && 
                <div>
                <button onClick={() => deleteBook(book.id)}>Delete</button>
              </div>
              }
            </div>
          </div>
        </div>
        <div>{isClicked && <ShowMoreCard book={book} isEdit={isEdit} formik={formik}/>}</div>
      </div>
    </>
  );
}

export default BookCard;
