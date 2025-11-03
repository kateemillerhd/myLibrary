const myLibrary = [];

function Book(title, author, pages, read) {
  this.id = crypto.randomUUID(); // unique ID for each book
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.info = function() {
    return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read}`;
  };
}

// Function to add a book to the library
function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
  return myLibrary;
}


addBookToLibrary("The Hobbit", "J.R. Tolkien", 259, "not yet read");
addBookToLibrary("Lord of the Flies", "William Golding", 217, "read");

myLibrary.forEach(book => console.log(book.info()));

function bookCard(book) {
  const bookContainer = document.getElementById("book-container");
  
  const newCard = document.createElement("div");
  newCard.classList.add('book-card');
  newCard.setAttribute("data-id", book.id);
  
  const titleEl = document.createElement("h3");
  titleEl.textContent = book.title;
  
  const authorEl = document.createElement("p");
  authorEl.textContent = `Author: ${book.author}`;
  
  const pagesEl = document.createElement("p");
  pagesEl.textContent = `Pages: ${book.pages}`;
  
  const readEl = document.createElement("p");
  readEl.textContent = `Status: ${book.read}`;
  
  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = book.read === "read" ? "Mark as Unread" : "Mark as Read";
 
  toggleBtn.addEventListener("click", () => {
    book.read = book.read === "read" ? "not yet read" : "read";
    readEl.textContent = `Status: ${book.read}`;
    toggleBtn.textContent = book.read === "read" ? "Mark as Unread" : "Mark as Read";
  });
  
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove Book";
  removeBtn.addEventListener("click", () => {
    const index = myLibrary.findIndex(b => b.id === book.id);
    if (index !== -1) myLibrary.splice(index, 1);
    
    bookContainer.removeChild(newCard);
  
    console.log("Removed:", book.title);
    console.log("Updated Library:", myLibrary);
  });
  
  newCard.append(titleEl, authorEl, pagesEl, readEl, toggleBtn, removeBtn);
  bookContainer.appendChild(newCard);
};

myLibrary.forEach(book => bookCard(book));

const addButton = document.getElementById("add");
const formPopup = document.getElementById("form-popup");
const closePopup = document.getElementById("close-popup");

addButton.addEventListener("click", () => {
  formPopup.classList.add("show");
});

closePopup.addEventListener("click", () => {
  formPopup.classList.remove("show");
});

formPopup.addEventListener("click", (e) => {
  if (e.target === formPopup) {
      formPopup.classList.remove("show");
  }
});

const addForm = document.getElementById("add-form");


addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read-status").value;
  
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
  
  bookCard(newBook);
  
  formPopup.classList.remove("show");
  addForm.reset();
})