# Prompt Log: <Library Loan Tracker>

Student: <Kenji Chong Kai Jin> | Student ID: <id> | Main tool: Antigravity

The log-prompt skill adds an entry after every task. Check each entry, then fill in the two STUDENT lines yourself.

<!-- Entries start below this line -->
## Entry 01 - 2026-12-10 11:02
- Tool and model: Codex, GPT-6
- Goal: Define the Library Loan Tracker requirements.
- Prompt (exact): "/grill-me I want to build a Library Loan Tracker for diploma students.\
Ask me one question at a time. When we are done, write docs/SPEC.md with\
3 to 5 features. Give each feature 2 \"Check\" lines that say how we test it.\
Do not write any code yet."
- What the agent did: Asked one requirement question at a time and drafted a five-feature specification with two checks per feature. No application code was written.
- Files changed: docs/SPEC.md, docs/PROMPT_LOG.md
- Result: Worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN
## Entry 02 - 2026-12-10 11:17
- Tool and model: Codex, GPT-6
- Goal: Build feature 1, the book catalog.
- Prompt (exact): "/plan Build feature 1 from [@Define library loan tracker spec](thread://01a25dde-521e-75d3-8a02-be05fa503da9?hostId=local)"
- What the agent did: Added the catalog form and book list, with required field checks and browser storage.
  Added responsive styling and documented the checks; browser testing was blocked by the browser URL policy.
- Files changed: index.html, style.css, script.js, docs/TESTS.md, docs/PROMPT_LOG.md
- Result: Partly worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN
## Entry 03 - 2026-12-10 11:26
- Tool and model: Codex, GPT-6
- Goal: Build feature 2, borrowing available books.
- Prompt (exact): "/plan Build feature 2 from [@Define library loan tracker spec](thread://01a25dde-521e-75d3-8a02-be05fa503da9?hostId=local)"
- What the agent did: Added borrower details, available-book selection, active loan records, three-day due dates, and availability updates.
  Added feature 2 checks; browser testing was blocked by the browser URL policy.
- Files changed: index.html, style.css, script.js, docs/TESTS.md, docs/PROMPT_LOG.md
- Result: Partly worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN
## Entry 04 - 2026-12-10 11:32
- Tool and model: Codex, GPT-6
- Goal: Build feature 3, recording book returns.
- Prompt (exact): "/plan Build feature 3 from [@Define library loan tracker spec](thread://01a25dde-521e-75d3-8a02-be05fa503da9?hostId=local)"
- What the agent did: Added return actions for active loans and a returned status in the loan list.
  Returns update book availability and are saved; browser testing was blocked by the browser URL policy.
- Files changed: index.html, style.css, script.js, docs/TESTS.md, docs/PROMPT_LOG.md
- Result: Partly worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN
## Entry 05 - 2026-12-10 11:42
- Tool and model: Codex, GPT-6
- Goal: Build feature 4, due and overdue tracking.
- Prompt (exact): "/plan Build feature 4 from [@Define library loan tracker spec](thread://01a25dde-521e-75d3-8a02-be05fa503da9?hostId=local)"
- What the agent did: Added overdue detection for active loans and red styling while retaining DD/MM/YYYY dates.
  Added due-date and overdue checks; browser testing was blocked by the browser URL policy.
- Files changed: script.js, style.css, docs/TESTS.md, docs/PROMPT_LOG.md
- Result: Partly worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN
## Entry 06 - 2026-12-10 11:46
- Tool and model: Codex, GPT-6
- Goal: Complete feature 5, saving tracker data.
- Prompt (exact): "/plan Build feature 5 from [@Define library loan tracker spec](thread://01a25dde-521e-75d3-8a02-be05fa503da9?hostId=local)"
- What the agent did: Confirmed existing code saves and reloads books and loans with localStorage, including return status and availability.
  Added the refresh-after-return check; browser testing was blocked by the browser URL policy.
- Files changed: docs/TESTS.md, docs/PROMPT_LOG.md
- Result: Partly worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN
## Entry 07 - 2026-12-10 12:13
- Tool and model: Codex, GPT-6
- Goal: Record the user's style.css color changes.
- Prompt (exact): "i was change some colors in style.css you give a new entry in docs/PROMPT_LOG.md"
- What the agent did: Added a log entry for the user's reported color changes.
  Did not edit style.css.
- Files changed: docs/PROMPT_LOG.md
- Result: Worked
- What I checked or changed myself: Change color to more clean
- Commit: STUDENT TO FILL IN
## Entry 08 - 2026-12-10 12:53
- Tool and model: Codex, GPT-6
- Goal: Add editing book details to the specification.
- Prompt (exact): "/grill-me add edit books details in my SPEC.md"
- What the agent did: Updated the book catalog feature to let library staff edit all listed book details.
  Replaced one catalog check with a check for editing and refresh persistence; wrote no application code.
- Files changed: docs/SPEC.md, docs/PROMPT_LOG.md
- Result: Worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN
## Entry 09 - 2026-12-10 12:57
- Tool and model: Codex, GPT-6
- Goal: Let staff edit books in the catalog.
- Prompt (exact): "/plan build feature 1 edit books in catalog from [@Define library loan tracker spec](thread://01a25dde-521e-75d3-8a02-be05fa503da9?hostId=local)"
- What the agent did: Added an edit action that loads the book into the existing form and saves changes to localStorage.
  Added edit checks; browser testing was blocked by the browser URL policy.
- Files changed: index.html, script.js, docs/TESTS.md, docs/PROMPT_LOG.md
- Result: Partly worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN
## Entry 10 - 2026-12-10 14:24
- Tool and model: Codex, GPT-6
- Goal: Show the book edit form in a separate box below the catalog.
- Prompt (exact): "(see conversation)"
- What the agent did: Moved editing into a separate box below the catalog that opens for editing and hides after save or cancel.
  Kept the add form separate and added an edit-box visibility check; browser testing was blocked by the browser URL policy.
- Files changed: index.html, script.js, docs/TESTS.md, docs/PROMPT_LOG.md
- Result: Partly worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN
## Entry 11 - 2026-12-11 14:51
- Tool and model: Codex, GPT-6
- Goal: Add catalog pagination, search, anchor navigation, popup messages, and animation.
- Prompt (exact): "1. List apply pagenation and apply search function\n2. button apply anchor and create navbar with anchor\n3. apply sweetalert\n4. apply gsap animation"
- What the agent did: Added catalog search and pagination, anchor links, a built-in dialog for messages, and CSS card animation.
  Updated the spec and test checklist; browser testing was blocked by the browser URL policy.
- Files changed: index.html, style.css, script.js, docs/SPEC.md, docs/TESTS.md, docs/PROMPT_LOG.md
- Result: Partly worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN
