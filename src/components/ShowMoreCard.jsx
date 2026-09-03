import React from "react";

function ShowMoreCard({ book, isEdit, formik }) {
  return isEdit ? (
    <>
    <div className="editShowMore">
        <div>
            <p>Author Name:</p>
            <input type="text"
               placeholder="Author Name"
               {...formik.getFieldProps("authorName")} />
        </div>
        <div>
            <p>Date of birth:</p>
              <input type="date" 
              {...formik.getFieldProps("dateOfBirth")}/>
        </div>
        <div>
            <p>Biography:</p>
            <textarea  
              placeholder="Short Biography"
              {...formik.getFieldProps("biography")}
              ></textarea>
        </div>
    </div>
    </>
  ) : (
    <>
      <div className="showContainer">
        <div>
          <p>Author Details</p>
        </div>
        <div>
          <p>Author Name: {book.authorName}</p>
        </div>
        <div>
          <p>Date of birth: {book.dateOfBirth}</p>
        </div>
        <div>
          <p>Biography: {book.biography}</p>
        </div>
      </div>
    </>
  );
}

export default ShowMoreCard;
