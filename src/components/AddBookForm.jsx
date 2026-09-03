import { useFormik } from "formik";
import React from "react";
import * as yup from "yup"

function AddBookForm({setShowAddBookForm,addBook}) {

  const formik = useFormik({
    initialValues:{
      bookName: "",
      isbn: "",
      publicationDate:"",
      authorName: "",
      dateOfBirth: "",
      biography: ""
    },

    validationSchema:yup.object({
      bookName:yup.string().required("required"),
      isbn:yup.number().required("required"),
      publicationDate: yup.date().required("required"),
      authorName: yup.string().required("required"),
      dateOfBirth: yup.date().required("required"),
      biography: yup.string().required("required")
    }),

    onSubmit:(values) => {
      alert("Form Submited");
      formik.resetForm();
      addBook(values);
      setShowAddBookForm(false)
    }
  })
  return (
    <div>
      <form onSubmit={formik.handleSubmit}>
        <div className="formContainer">
          <div className="xBtn">
            <button  type='button'
            onClick={()=> setShowAddBookForm(false)}>X</button>
          </div>
          
          <div className="topContainer">
              <h3>Book Details</h3>         
            <div>
              {formik.touched.bookName && formik.errors.bookTitle ? <p style={{color:'red'}}>{formik.errors.bookName}</p> : null}
              <input type='text'
               placeholder="Book Tittle"              
               {...formik.getFieldProps("bookName")} />
            </div>
            <div>
              {formik.touched.isbn && formik.errors.isbn ? <p style={{color:'red'}}>{formik.errors.isbn}</p> : null}
              <input type='number'
               placeholder="ISBN Number" 
               {...formik.getFieldProps("isbn")}/>
            </div>
            <div>
              <p>Publication Date</p>
              {formik.touched.publicationDate && formik.errors.publicationDate ? <p style={{color:'red'}}>{formik.errors.publicationDate}</p> : null}
              <input type="date" 
              {...formik.getFieldProps("publicationDate")} />
            </div>
          </div>
          <hr />
          <div className="bottomContainer">
            <h3>Author Details</h3>
            <div>
              {formik.touched.authorName && formik.errors.authorName ? <p style={{color:'red'}}>{formik.errors.authorName}</p> : null}
              <input type="text"
               placeholder="Author Name"
               {...formik.getFieldProps("authorName")} />
            </div>
            <div>
              {formik.touched.dateOfBirth && formik.errors.dateOfBirth ? <p style={{color:'red'}}>{formik.errors.dateOfBirth}</p> : null}
              <p>Date Of Bith</p>
              <input type="date" 
              {...formik.getFieldProps("dateOfBirth")}/>
            </div>
            <div>
              {formik.touched.biography && formik.errors.biography ? <p style={{color:'red'}}>{formik.errors.biography}</p> : null}
              <textarea  
              placeholder="Short Biography"
              {...formik.getFieldProps("biography")}
              ></textarea>
            </div>

            <div>
              <button type='submit' >Add Book</button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddBookForm;
