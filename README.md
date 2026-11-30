# Virtual bookshelf

A catalogue of the books Nathan Auyeung is reading and has read: every cover in a 3-column grid, split into **In progress** and **Completed**. Click a book to see its cover, author and a short description; the title links to the book on Amazon.ca.

Live: https://njauyeung.github.io/virtual-bookshelf/

## Add a book

Edit `books.js`: add a block to `reading` (in progress) or `read` (finished) with `title`, `author`, `cover` (an Open Library cover id, or `null` to show a plain cover in the book's colours) and a one- or two-sentence `description`. To move a book from in progress to completed, move its block from `reading` to `read`. Push to `main`.

Covers load from [Open Library](https://openlibrary.org).
