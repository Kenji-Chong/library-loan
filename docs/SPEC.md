# Project Spec: Library Loan Tracker

Student: Kenji Chong Kai Jin | Approved by instructor: <initials and date>

## What the app is for
The Library Loan Tracker helps library customers find books and borrow them. Library staff manage the book list and record returns, while the tracker shows due dates and overdue loans.

## Features
1. Book catalog
   - Show each book's title, subtitle, author, availability, and genre.
   - Library staff can add a book to the catalog and edit its title, subtitle, author, availability, and genre.
   - Let staff search catalog details and move between pages of books.
   - Add anchor navigation, popup messages, and simple CSS animation for catalog cards.
   - Check: Add a book, then search and page through the catalog to find it.
   - Check: Edit a book's details and confirm the updated values appear in the catalog after refreshing the page.
2. Borrow a book
   - Let customers borrow an available book and enter their full name, phone number, email, and IC.
   - Set the due date automatically to three days after the borrow date and update availability.
   - Check: Borrow an available book with all borrower details and confirm the loan and three-day due date appear.
   - Check: Leave a required borrower detail blank and confirm the loan is not recorded.
3. Record a return
   - automatic record a return and make the book available again.
   - Check: Return an active loan and confirm it is marked returned and the book is available.
   - Check: Try to return the same loan again and confirm it stays marked as returned.
4. Due and overdue tracking
   - Show loan due dates as DD/MM/YYYY and mark overdue loans in red.
   - Check: Confirm a new loan's due date is three days after its borrow date and uses DD/MM/YYYY.
   - Check: Confirm an overdue loan is shown in red and a loan that is not overdue is not shown in red.
5. Save tracker data
   - Save books and loan records in the browser with localStorage.
   - Check: Refresh the page and confirm books and active loans are still shown.
   - Check: Refresh after a return and confirm the returned status and book availability are still shown.

## Not in this version
- Late fee tracking.
- Online account sign-in or syncing data between devices.
