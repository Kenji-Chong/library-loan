# Test Cases: Library Loan Tracker

| # | Test | Steps | Expected result | Result | Bug found by |
| --- | --- | --- | --- | --- | --- |
| 1 | Add a complete book | Enter title, subtitle, author, availability, and genre, then select Add book | Book appears with all five details | Not run: browser access was blocked | Agent |
| 2 | Empty detail | Leave a required text field blank and submit | Friendly message appears on the page | Not run: browser access was blocked | Agent |
| 3 | Whitespace detail | Enter only spaces in a required text field and submit | Book is not added and a friendly message appears | Not run: browser access was blocked | Agent |
| 4 | Data after refresh | Add a book, then refresh the page | Book is still in the catalog | Not run: browser access was blocked | Agent |
| 5 | Phone width | Resize the browser to 375px wide | Everything fits, nothing cut off | Not run: browser access was blocked | Agent |

The JavaScript syntax check passed with `node --check script.js`. Browser checks need to be run after opening `index.html` in a browser.

The spec's unavailable-book borrowing check depends on feature 2, so it remains pending until borrowing is built.

## Bugs found and fixed
| Bug | Found by (me / agent) | How it was fixed |
| --- | --- | --- |
