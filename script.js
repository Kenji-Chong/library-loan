const storageKey = "libraryLoanBooks";
const loanStorageKey = "libraryLoanRecords";
const bookForm = document.querySelector("#book-form");
const bookList = document.querySelector("#book-list");
const pageMessage = document.querySelector("#page-message");
const emptyMessage = document.querySelector("#empty-message");
const bookCount = document.querySelector("#book-count");
const catalogSearch = document.querySelector("#catalog-search");
const pageInformation = document.querySelector("#page-information");
const previousPageButton = document.querySelector("#previous-page");
const nextPageButton = document.querySelector("#next-page");
const catalogMessage = document.querySelector("#catalog-message");
const editBookPanel = document.querySelector("#edit-book-panel");
const editBookForm = document.querySelector("#edit-book-form");
const editMessage = document.querySelector("#edit-message");
const borrowForm = document.querySelector("#borrow-form");
const borrowBook = document.querySelector("#borrow-book");
const borrowMessage = document.querySelector("#borrow-message");
const borrowerEmailInput = document.querySelector("#borrower-email");
const loanList = document.querySelector("#loan-list");
const emptyLoansMessage = document.querySelector("#empty-loans-message");
const loanCount = document.querySelector("#loan-count");
const returnMessage = document.querySelector("#return-message");
const messageDialog = document.querySelector("#message-dialog");
const popupMessage = document.querySelector("#popup-message");
const closeMessageButton = document.querySelector("#close-message");
const booksPerPage = 5;
let editingBookIndex = null;
let currentCatalogPage = 1;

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

// Read saved loan records from the browser.
function getLoans() {
  try {
    return JSON.parse(localStorage.getItem(loanStorageKey)) || [];
  } catch {
    return [];
  }
}

// Save loan records in the browser.
function saveLoans(loans) {
  localStorage.setItem(loanStorageKey, JSON.stringify(loans));
}

// Show a short message below the form.
function showMessage(message) {
  pageMessage.textContent = message;
  showPopupMessage(message);
}

// Show a short message below the borrow form.
function showBorrowMessage(message) {
  borrowMessage.textContent = message;
  showPopupMessage(message);
}

// Open a small message window with the given text.
function showPopupMessage(message) {
  popupMessage.textContent = message;
  if (!messageDialog.open) messageDialog.showModal();
}

// Close the message window.
function closePopupMessage() {
  messageDialog.close();
}

// Return today's date in the browser's local calendar.
function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Add three days to a date written as year-month-day.
function getDueDate(borrowDate) {
  const [year, month, day] = borrowDate.split("-").map(Number);
  const dueDate = new Date(year, month - 1, day + 3);
  const dueMonth = String(dueDate.getMonth() + 1).padStart(2, "0");
  const dueDay = String(dueDate.getDate()).padStart(2, "0");
  return `${dueDate.getFullYear()}-${dueMonth}-${dueDay}`;
}

// Show a year-month-day date as day/month/year.
function formatDate(dateString) {
  const [year, month, day] = dateString.split("-");
  return `${day}/${month}/${year}`;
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
  const searchText = catalogSearch.value.trim().toLowerCase();
  const matchingBooks = books
    .map((book, index) => ({ book, index }))
    .filter(({ book }) => `${book.title} ${book.subtitle} ${book.author} ${book.genre} ${book.availability}`.toLowerCase().includes(searchText));
  bookList.replaceChildren();
  emptyMessage.hidden = matchingBooks.length > 0;
  emptyMessage.textContent = books.length === 0 ? "No books have been added yet." : "No books match your search.";
  bookCount.textContent = `${matchingBooks.length} ${matchingBooks.length === 1 ? "book" : "books"}`;
  const pageCount = Math.max(1, Math.ceil(matchingBooks.length / booksPerPage));
  currentCatalogPage = Math.min(currentCatalogPage, pageCount);
  pageInformation.textContent = `Page ${currentCatalogPage} of ${pageCount}`;
  previousPageButton.disabled = currentCatalogPage === 1;
  nextPageButton.disabled = currentCatalogPage === pageCount;
  const firstBookIndex = (currentCatalogPage - 1) * booksPerPage;
  matchingBooks.slice(firstBookIndex, firstBookIndex + booksPerPage)
    .forEach(({ book, index }) => bookList.append(createBookCard(book, index)));
  renderBorrowOptions(books);
}

// Filter the catalog when the search text changes.
function handleCatalogSearch() {
  currentCatalogPage = 1;
  renderBooks();
}

// Show the previous or next page of catalog books.
function handlePaginationClick(event) {
  currentCatalogPage += event.currentTarget.id === "next-page" ? 1 : -1;
  renderBooks();
}

// Build one catalog card with its edit button.
function createBookCard(book, index) {
  const item = document.createElement("li");
  const card = document.createElement("article");
  const title = document.createElement("h3");
  const subtitle = document.createElement("p");
  const details = document.createElement("p");
  const editButton = document.createElement("button");
  card.className = "book-card";
  title.textContent = book.title;
  subtitle.className = "book-subtitle";
  subtitle.textContent = book.subtitle;
  details.className = "book-details";
  addBookDetail(details, "Author", book.author);
  addBookDetail(details, "Availability", book.availability, book.availability === "Unavailable" ? "availability-unavailable" : "");
  addBookDetail(details, "Genre", book.genre);
  editButton.type = "button";
  editButton.className = "edit-book-button";
  editButton.dataset.bookIndex = index;
  editButton.textContent = `Edit ${book.title}`;
  card.append(title, subtitle, details, editButton);
  item.append(card);
  return item;
}

// Load a book's details into the form for editing.
function startBookEdit(bookIndex) {
  const book = getBooks()[bookIndex];
  if (!book) return;
  editingBookIndex = bookIndex;
  editBookForm.elements.title.value = book.title;
  editBookForm.elements.subtitle.value = book.subtitle;
  editBookForm.elements.author.value = book.author;
  editBookForm.elements.availability.value = book.availability;
  editBookForm.elements.genre.value = book.genre;
  catalogMessage.textContent = "";
  editMessage.textContent = `Editing ${book.title}.`;
  editBookPanel.hidden = false;
  editBookPanel.scrollIntoView({ behavior: "smooth", block: "center" });
}

// Hide the edit box and show a cancellation message.
function cancelBookEdit() {
  hideEditBookPanel();
  catalogMessage.textContent = "Book editing cancelled.";
  showPopupMessage("Book editing cancelled.");
}

// Clear the edit form and hide its box.
function hideEditBookPanel() {
  editingBookIndex = null;
  editBookForm.reset();
  editBookPanel.hidden = true;
  editMessage.textContent = "";
}

// Find the edit button clicked in the catalog.
function handleBookListClick(event) {
  const editButton = event.target.closest(".edit-book-button");
  if (!editButton) return;
  startBookEdit(Number(editButton.dataset.bookIndex));
}

// Fill the book selector with books that are available.
function renderBorrowOptions(books) {
  borrowBook.replaceChildren();
  const prompt = document.createElement("option");
  prompt.value = "";
  prompt.textContent = books.some((book) => book.availability === "Available") ? "Choose a book" : "No books available";
  borrowBook.append(prompt);
  // Add each available book to the selector.
  books.forEach((book, index) => {
    if (book.availability !== "Available") return;
    const option = document.createElement("option");
    option.value = index;
    option.textContent = book.title;
    borrowBook.append(option);
  });
}

// Show every loan with its borrower and due date.
function renderLoans() {
  const loans = getLoans();
  loanList.replaceChildren();
  emptyLoansMessage.hidden = loans.length > 0;
  loanCount.textContent = `${loans.length} ${loans.length === 1 ? "loan" : "loans"}`;
  loans.forEach((loan, index) => loanList.append(createLoanCard(loan, index)));
}

// Build a card that shows a loan and its return action.
function createLoanCard(loan, index) {
  const item = document.createElement("li");
  const card = document.createElement("article");
  const title = document.createElement("h3");
  const borrower = document.createElement("p");
  const dates = document.createElement("p");
  const status = document.createElement("p");
  const overdue = isLoanOverdue(loan);
  card.className = overdue ? "book-card loan-card overdue-card" : "book-card loan-card";
  title.textContent = loan.bookTitle;
  borrower.textContent = `Borrower: ${loan.borrowerName}`;
  dates.textContent = `Borrowed: ${formatDate(loan.borrowDate)} · Due: ${formatDate(loan.dueDate)}`;
  if (overdue) dates.className = "overdue-text";
  status.className = overdue ? "loan-status overdue-text" : "loan-status";
  status.textContent = `Status: ${overdue ? "Overdue" : loan.status}`;
  card.append(title, borrower, dates, status);
  if (loan.status === "Active") card.append(createReturnButton(index));
  item.append(card);
  return item;
}

// Check whether an active loan is past its due date.
function isLoanOverdue(loan) {
  return loan.status === "Active" && loan.dueDate < getTodayDate();
}

// Create a button for returning one active loan.
function createReturnButton(index) {
  const returnButton = document.createElement("button");
  returnButton.type = "button";
  returnButton.className = "return-button";
  returnButton.dataset.loanIndex = index;
  returnButton.textContent = "Record return";
  return returnButton;
}

// Return a book and update its loan and catalog records.
function handleBookReturn(loanIndex) {
  const loans = getLoans();
  const loan = loans[loanIndex];
  if (!loan || loan.status !== "Active") return;

  const books = getBooks();
  const bookIndex = findLoanBookIndex(loan, books);
  if (!books[bookIndex]) {
    returnMessage.textContent = "The book for this loan could not be found.";
    showPopupMessage(returnMessage.textContent);
    return;
  }

  loan.status = "Returned";
  books[bookIndex].availability = "Available";
  saveLoans(loans);
  saveBooks(books);
  renderBooks();
  renderLoans();
  returnMessage.textContent = `${loan.bookTitle} was marked as returned.`;
  showPopupMessage(returnMessage.textContent);
}

// Find the catalog book linked to a loan.
function findLoanBookIndex(loan, books) {
  if (Number.isInteger(loan.bookIndex)) return loan.bookIndex;
  const matchingIndexes = books
    .map((book, index) => book.title === loan.bookTitle && book.availability === "Unavailable" ? index : -1)
    .filter((index) => index >= 0);
  return matchingIndexes.length === 1 ? matchingIndexes[0] : -1;
}

// Handle a click on a return button in the loan list.
function handleLoanListClick(event) {
  const returnButton = event.target.closest(".return-button");
  if (!returnButton) return;
  handleBookReturn(Number(returnButton.dataset.loanIndex));
}

// Check the add form and add a book to the catalog.
function handleFormSubmit(event) {
  event.preventDefault();
  const book = getBookDetails(bookForm);
  if (!hasBookDetails(book)) {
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

// Check the edit form and save changes to the selected book.
function handleEditBookSubmit(event) {
  event.preventDefault();
  const book = getBookDetails(editBookForm);
  if (!hasBookDetails(book)) {
    editMessage.textContent = "Please fill in every book detail.";
    showPopupMessage(editMessage.textContent);
    return;
  }
  const books = getBooks();
  if (!books[editingBookIndex]) return;
  books[editingBookIndex] = book;
  saveBooks(books);
  renderBooks();
  hideEditBookPanel();
  catalogMessage.textContent = `${book.title} was updated.`;
  showPopupMessage(catalogMessage.textContent);
}

// Read and tidy the details from a book form.
function getBookDetails(form) {
  const formData = new FormData(form);
  return {
    title: formData.get("title").trim(),
    subtitle: formData.get("subtitle").trim(),
    author: formData.get("author").trim(),
    availability: formData.get("availability"),
    genre: formData.get("genre").trim()
  };
}

// Check that each required book detail has a value.
function hasBookDetails(book) {
  return Boolean(book.title && book.subtitle && book.author && book.genre);
}

// Check the borrower details and record a loan.
function handleBorrowSubmit(event) {
  event.preventDefault();
  const formData = new FormData(borrowForm);
  const borrower = getBorrowerDetails(formData);
  const books = getBooks();

  if (!formData.get("bookIndex") || !borrower.name || !borrower.phone || !borrower.email || !borrower.ic) {
    showBorrowMessage("Choose an available book and fill in every borrower detail.");
    return;
  }
  if (borrowerEmailInput.validity.typeMismatch || !books[borrower.bookIndex] || books[borrower.bookIndex].availability !== "Available") {
    showBorrowMessage("Check the email address and choose an available book.");
    return;
  }

  const borrowDate = getTodayDate();
  const loan = createLoan(books[borrower.bookIndex], borrower, borrowDate, borrower.bookIndex);
  books[borrower.bookIndex].availability = "Unavailable";
  const loans = getLoans();
  loans.push(loan);
  saveBooks(books);
  saveLoans(loans);
  renderBooks();
  renderLoans();
  borrowForm.reset();
  showBorrowMessage(`${loan.bookTitle} was borrowed. It is due on ${formatDate(loan.dueDate)}.`);
}

// Collect the borrower details from the form.
function getBorrowerDetails(formData) {
  return {
    bookIndex: Number(formData.get("bookIndex")),
    name: formData.get("borrowerName").trim(),
    phone: formData.get("phoneNumber").trim(),
    email: formData.get("email").trim(),
    ic: formData.get("ic").trim()
  };
}

// Create a loan record with its three-day due date.
function createLoan(book, borrower, borrowDate, bookIndex) {
  return {
    bookIndex,
    bookTitle: book.title,
    borrowerName: borrower.name,
    phoneNumber: borrower.phone,
    email: borrower.email,
    ic: borrower.ic,
    borrowDate,
    dueDate: getDueDate(borrowDate),
    status: "Active"
  };
}

bookForm.addEventListener("submit", handleFormSubmit);
catalogSearch.addEventListener("input", handleCatalogSearch);
previousPageButton.addEventListener("click", handlePaginationClick);
nextPageButton.addEventListener("click", handlePaginationClick);
bookList.addEventListener("click", handleBookListClick);
editBookForm.addEventListener("submit", handleEditBookSubmit);
document.querySelector("#cancel-edit-button").addEventListener("click", cancelBookEdit);
closeMessageButton.addEventListener("click", closePopupMessage);
borrowForm.addEventListener("submit", handleBorrowSubmit);
loanList.addEventListener("click", handleLoanListClick);
renderBooks();
renderLoans();
