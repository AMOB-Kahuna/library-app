const myBooksBtn = document.querySelector("#my-books-btn")
const unreadBtn = document.querySelector("#unread-btn")
const readBtn = document.querySelector("#read-btn")
const statusBtn = document.querySelector("#status-btn")
const addBtn = document.querySelector("#add-btn")
const shelf = document.querySelector("#shelf")

const myLibrary = []
const booksRead = []
const booksUnread = []

function Book(title, author, pages, read, id) {
  // the constructor...
  this.title = title
  this.author = author
  this.pages = pages
  this.read = read
  this.id = id
}

Book.prototype.changeStatus = function() {
  console.log(`Hello I'm ${this.title}`)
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
// console.log(myLibrary)
for (let book of myLibrary) {
  console.log(book.changeStatus())
}

function displayBooksInShelf(library) {
  library.map( book => {
    
    const bookElement = `
      <div>
        <p class="title">${book.title}</p>
        <span>By</span>
        <p class="author">${book.author}</p>
        <p class="pages">${book.pages}</p>
      </div>
      <button class="btn ${book.read ? "read" : "unread"}" id="status-btn">${book.read ? "Read" : "Unread"}</button>
    `

    const bookContainer = document.createElement("div")
    bookContainer.classList.add("book")
    bookContainer.innerHTML = bookElement
    shelf.appendChild(bookContainer)
  })
}

displayBooksInShelf(myLibrary)

