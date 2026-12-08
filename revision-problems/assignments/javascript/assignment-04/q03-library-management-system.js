// Library Management System
// BridgeLabz ASSIGNMENT-04 — Question 3
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

class Book{constructor(title,author){this.title=title;this.author=author;this.isBorrowed=false;}borrow(){if(this.isBorrowed)throw new Error("Book is already borrowed");this.isBorrowed=true;}returnBook(){this.isBorrowed=false;}}
const library=[new Book("Clean Code","Robert C. Martin"),new Book("Eloquent JavaScript","Marijn Haverbeke")];library[0].borrow();library[0].returnBook();console.table(library);
