const myBooksBtn = document.querySelector("#my-books-btn")
const unreadBtn = document.querySelector("#unread-btn")
const readBtn = document.querySelector("#read-btn")
const statusBtn = document.querySelector("#status-btn")

const myLibrary = [];

function Book(title, author, pages, read, id) {
  // the constructor...
  this.title = title
  this.author = author
  this.pages = pages
  this.read = read
  this.id = id
}

function addBookToLibrary(title, author, pages, read) {
  // take params, create a book then store it in the array
  const newBook = new Book(title, author, pages, read, crypto.randomUUID())
  myLibrary.push(newBook)
}

addBookToLibrary("The Hobbit", "J.R.R. Translein", 256, false)
addBookToLibrary("The Queen", "Robert Downey", 120, true)
addBookToLibrary("Avengers", "Greg Belanti", 900, true)
addBookToLibrary("Antman", "Posiedon", 300, false)
console.log(myLibrary)
for (let book of myLibrary) {
  console.log(book.title)
}

