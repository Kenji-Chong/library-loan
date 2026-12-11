# Test Cases: Library Loan Tracker

| # | Test | Steps | Expected result | Result | Bug found by |
| --- | --- | --- | --- | --- | --- |
| 1 | Add a complete book | Enter title, subtitle, author, availability, and genre, then select Add book | Book appears with all five details | Not run: browser access was blocked | Agent |
| 2 | Empty detail | Leave a required text field blank and submit | Friendly message appears on the page | Not run: browser access was blocked | Agent |
| 3 | Whitespace detail | Enter only spaces in a required text field and submit | Book is not added and a friendly message appears | Not run: browser access was blocked | Agent |
| 4 | Data after refresh | Add a book, then refresh the page | Book is still in the catalog | Not run: browser access was blocked | Agent |
| 5 | Phone width | Resize the browser to 375px wide | Everything fits, nothing cut off | Not run: browser access was blocked | Agent |
| 6 | Borrow an available book | Add an available book, then enter all borrower details and record the borrow | Loan appears with a due date three days later in DD/MM/YYYY, and the book becomes unavailable | Not run: browser access was blocked | Agent |
| 7 | Missing borrower detail | Leave one borrower field blank and submit | Loan is not recorded and a friendly message appears | Not run: browser access was blocked | Agent |
| 8 | Unavailable book | Mark a book unavailable and open the book selector | Unavailable book cannot be selected for borrowing | Not run: browser access was blocked | Agent |
| 9 | Loan after refresh | Record a borrow and refresh the page | Active loan remains visible and the book remains unavailable | Not run: browser access was blocked | Agent |
| 10 | Record a return | Select Record return for an active loan | Loan status becomes Returned and its book becomes available | Not run: browser access was blocked | Agent |
| 11 | Return the same loan again | Try to return a loan already marked Returned | It stays Returned and does not change another book | Not run: browser access was blocked | Agent |
| 12 | Due date format | Record a loan and view its due date | Due date is shown as DD/MM/YYYY | Not run: browser access was blocked | Agent |
| 13 | Overdue loan | Set an active loan's due date to yesterday and refresh | Loan is labelled Overdue and shown in red | Not run: browser access was blocked | Agent |
| 14 | Not overdue or returned loan | View an active loan due today and a returned loan due yesterday | Neither loan is labelled Overdue or shown in red | Not run: browser access was blocked | Agent |
| 15 | Return saved after refresh | Record a return and refresh the page | Loan still shows Returned and the book remains available | Not run: browser access was blocked | Agent |
| 16 | Edit a book | Select Edit, change the title and availability, then save | Updated details appear in the catalog and the borrow selector follows the new availability | Not run: browser access was blocked | Agent |
| 17 | Invalid book edit | Clear a required text detail and save the edit | The book is not changed and a friendly message appears | Not run: browser access was blocked | Agent |
| 18 | Edited book after refresh | Edit a book, save, and refresh the page | Updated details and availability remain saved | Not run: browser access was blocked | Agent |
| 19 | Edit box visibility | Load the page, then select Edit on a catalog book and cancel | Edit box is hidden at first, appears with that book's details, and hides after cancel | Not run: browser access was blocked | Agent |
| 20 | Catalog search | Type a title, author, or genre in search | Only matching books appear; no match shows a friendly empty message | Not run: browser access was blocked | Agent |
| 21 | Catalog pagination | Add more than five books and use Previous and Next | Each page shows up to five books and page buttons disable at the ends | Not run: browser access was blocked | Agent |
| 22 | Anchor navigation | Select each navigation link | Page moves to the matching section | Not run: browser access was blocked | Agent |
| 23 | Popup and card animation | Add a book, close the popup, and view its catalog card | Popup closes from its button and card animates into view | Not run: browser access was blocked | Agent |

The JavaScript syntax check passed with `node --check script.js`. Browser checks need to be run after opening `index.html` in a browser.

## Bugs found and fixed
| Bug | Found by (me / agent) | How it was fixed |
| --- | --- | --- |
