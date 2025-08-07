const navs = document.querySelectorAll(".nav")
const shelf = document.querySelector("#shelf")
const formModal = document.querySelector("#add-book-modal")
const newBookForm = document.querySelector("#new-book-form")

let activeNav = "all-books"
const myLibrary = []
let booksRead, booksUnread


function Book(title, author, pages, read, id) {
  // the constructor...
  this.title = title
  this.author = author
  this.pages = pages
  this.read = read
  this.id = id
}

Book.prototype.changeStatus = function() {
  this.read = !this.read
}

function addBookToLibrary(title, author, pages, read) {
  // take params, create a book then store it in the array
  const newBook = new Book(title, author, pages, read, crypto.randomUUID())
  myLibrary.push(newBook)
}

function getReadAndUnreadBooks() {
  if (myLibrary.length > 0) {
    booksRead = myLibrary.filter(book => book.read)
    booksUnread = myLibrary.filter(book => !book.read)
  }
}

addBookToLibrary("The Hobbit", "J.R.R. Translein", 256, false)
addBookToLibrary("The Queen", "Robert Downey", 120, true)
addBookToLibrary("Avengers", "Greg Belanti", 900, true)
addBookToLibrary("Antman", "Posiedon", 300, false)
addBookToLibrary("The Hobbit", "J.R.R. Translein", 256, false)
addBookToLibrary("The Queen", "Robert Downey", 120, true)
addBookToLibrary("Avengers", "Greg Belanti", 900, true)
addBookToLibrary("Antman", "Posiedon", 300, false)
addBookToLibrary("The Hobbit", "J.R.R. Translein", 256, false)
addBookToLibrary("The Queen", "Robert Downey", 120, true)
addBookToLibrary("Avengers", "Greg Belanti", 900, true)
addBookToLibrary("Antman", "Posiedon", 300, false)
// console.log(myLibrary)
// for (let book of myLibrary) {
//   console.log(book.changeStatus())
// }

function displayBooksInShelf(library) {
  if (library.length < 1) {
    shelf.innerHTML = ""
    const emptyShelfElement = document.createElement("div")
    emptyShelfElement.textContent = "Shelf is empty"
    emptyShelfElement.style.color = "#e43e3e"
    shelf.appendChild(emptyShelfElement)
  } else {
    shelf.innerHTML = ""
    library.map( book => {
      
      const bookElement = `
        <div>
          <p class="title">${book.title}</p>
          <span>By</span>
          <p class="author">${book.author}</p>
          <p class="pages">${book.pages}</p>
        </div>
        <button 
          class="btn ${book.read ? "read" : "unread"}"
          id="status-btn"
          data-status-id="${book.id}"
        >
          ${book.read ? "Read" : "Unread"}
        </button>
      `
  
      const bookContainer = document.createElement("div")
      bookContainer.classList.add("book")
      bookContainer.innerHTML = bookElement
      shelf.appendChild(bookContainer)
    })
  }
}

function setActiveNav(activeNavId) {
  for (let nav of navs) {
    // console.log(nav.id)
    if (nav.id === activeNavId) {
      nav.classList.add("active")
    } else {
      nav.classList.remove("active")
    }
  }
}

function rerenderBooksInShelf() {
  if (activeNav === "all-books") {
    displayBooksInShelf(myLibrary)
  } else if (activeNav === "read-books") {
    displayBooksInShelf(booksRead)
  } else if (activeNav === "unread-books") {
    displayBooksInShelf(booksUnread)
  }
}

getReadAndUnreadBooks()
displayBooksInShelf(myLibrary)
// console.log(booksRead)
// console.log(booksUnread)

document.addEventListener( 'click', e => {
  if (e.target.id === "my-books-btn") {
    if (!e.target.classList.contains("active")) {
      activeNav = "all-books"
      setActiveNav(e.target.id)
      rerenderBooksInShelf()
    }
  } else if (e.target.id === "unread-btn") {
    if (!e.target.classList.contains("active")) {
      activeNav = "unread-books"
      setActiveNav(e.target.id)
      rerenderBooksInShelf()
    }
  } else if (e.target.id === "read-btn") {
    if (!e.target.classList.contains("active")) {
      activeNav = "read-books"
      setActiveNav(e.target.id)
      rerenderBooksInShelf()
    }
  } else if (e.target.dataset.statusId) {
    for (let book of myLibrary) {
      if (book.id === e.target.dataset.statusId) {
        book.changeStatus()
      }
    }
    getReadAndUnreadBooks()
    rerenderBooksInShelf()
  } else if (e.target.id === "add-btn") {
    formModal.style.display = "flex"
  } else if (e.target.id === "close-form-modal") {
    formModal.style.display = "none"
  } else if (e.target.id === "form-add-btn") {
    e.preventDefault()
    const bookForm = new FormData(newBookForm)

    console.log(bookForm.get("title"))
    const title = bookForm.get("title")
    const author = bookForm.get("author")
    const pages = bookForm.get("pages")
    const read = bookForm.get("status")

    addBookToLibrary(title, author, pages, read)
    getReadAndUnreadBooks()
    formModal.style.display = "none"
    rerenderBooksInShelf()
  }
})