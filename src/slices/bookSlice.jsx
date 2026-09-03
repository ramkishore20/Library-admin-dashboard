import { createSlice } from "@reduxjs/toolkit";

const bookSlice = createSlice({

    name: "book",

    initialState:{
        books:[]
    },
    reducers:{
        getBooks : (state,action) => {
            state.books = action.payload;
        },
        
        addBook : (state,action) =>{
            state.books = [
                ...state.books,
                action.payload
            ]
        },
        editBook :(state,action) => {
            state.books = state.books.map((book) => 
                book.id === action.payload.bookId ?{
                    ...book,
                    bookName : action.payload.bookName,
                    isbn: action.payload.isbn,
                    publicationDate:action.payload.publicationDate,
                    authorName:action.payload.authorName,
                    dateOfBirth:action.payload.dateOfBirth,
                    biography:action.payload.biography
                } :
                book
            )
        },
        deleteBook : (state,action) =>{
            state.books = state.books.filter((book)=> book.id != action.payload)
        }

    }
})

export const {
    getBooks,
    addBook,
    editBook,
    deleteBook
} = bookSlice.actions;
export default bookSlice.reducer;