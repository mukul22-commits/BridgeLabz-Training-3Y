"use strict";
// Q3: Book records support issue/return and ISBN lookup.
class Book {
  constructor(title,author,isbn){Object.assign(this,{title,author,isbn,isIssued:false});}
  issueBook(){if(this.isIssued)throw new Error("Book is already issued");this.isIssued=true;}
  returnBook(){if(!this.isIssued)throw new Error("Book is not currently issued");this.isIssued=false;}
}
const library=[new Book("Clean Code","Robert C. Martin","9780132350884"),new Book("Eloquent JavaScript","Marijn Haverbeke","9781593279509"),new Book("The Pragmatic Programmer","David Thomas","9780135957059")];
function findBookByISBN(isbn){return library.find(book=>book.isbn===isbn);}
function issueByISBN(isbn){const book=findBookByISBN(isbn);if(!book)throw new Error("No book found for this ISBN");book.issueBook();return book;}
console.log("Available books:");console.table(library.filter(book=>!book.isIssued));
try{console.log("Issued:",issueByISBN("9780132350884").title);}catch(error){console.error(error.message);}
