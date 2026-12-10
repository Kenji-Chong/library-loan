const storageKey = "libraryLoanBooks";
const bookForm = document.querySelector("#book-form");
const bookList = document.querySelector("#book-list");
const pageMessage = document.querySelector("#page-message");
const emptyMessage = document.querySelector("#empty-message");
const bookCount = document.querySelector("#book-count");

// Read saved books from the browser.
function getBooks() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch {
    return [];
  }
}

// Save the current books in the browser.
function saveBooks(books) {
  localStorage.setItem(storageKey, JSON.stringify(books));
}

// Show a short message below the form.
function showMessage(message) {
  pageMessage.textContent = message;
}

// Add one detail label to a book card.
function addBookDetail(card, label, value, extraClass = "") {
  const detail = document.createElement("span");
  detail.className = `book-detail ${extraClass}`.trim();
  detail.textContent = `${label}: ${value}`;
  card.append(detail);
}

// Show every saved book in the catalog.
function renderBooks() {
  const books = getBooks();
  bookList.replaceChildren();
  emptyMessage.hidden = books.length > 0;
  bookCount.textContent = `${books.length} ${books.length === 1 ? "book" : "books"}`;

  books.forEach((book) => {
    const item = document.createElement("li");
    const card = document.createElement("article");
    const title = document.createElement("h3");
    const subtitle = document.createElement("p");
    const details = document.createElement("p");
    card.className = "book-card";
    title.textContent = book.title;
    subtitle.className = "book-subtitle";
    subtitle.textContent = book.subtitle;
    details.className = "book-details";
    addBookDetail(details, "Author", book.author);
    addBookDetail(details, "Availability", book.availability, book.availability === "Unavailable" ? "availability-unavailable" : "");
    addBookDetail(details, "Genre", book.genre);
    card.append(title, subtitle, details);
    item.append(card);
    bookList.append(item);
  });
}

// Check the form and add a book to the catalog.
function handleFormSubmit(event) {
  event.preventDefault();
  const formData = new FormData(bookForm);
  const book = {
    title: formData.get("title").trim(),
    subtitle: formData.get("subtitle").trim(),
    author: formData.get("author").trim(),
    availability: formData.get("availability"),
    genre: formData.get("genre").trim()
  };

  if (!book.title || !book.subtitle || !book.author || !book.genre) {
    showMessage("Please fill in every book detail.");
    return;
  }

  const books = getBooks();
  books.push(book);
  saveBooks(books);
  renderBooks();
  bookForm.reset();
  showMessage(`${book.title} was added to the catalog.`);
}

bookForm.addEventListener("submit", handleFormSubmit);
renderBooks();
