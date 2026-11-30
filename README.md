# Virtual bookshelf

Nathan Auyeung's books, shelved spine-out on a mid-century walnut bookshelf. Click a spine to pull out the book: cover, a short description, and a link to buy it on Amazon.ca.

Live: https://njauyeung.github.io/virtual-bookshelf/

## Add a book

Edit `books.js`: add a block to `reading` (in progress) or `read` (finished) with `title`, `author`, `cover` (an Open Library cover id, or `null` for a designed cover), `spine` colours, `width`, `h` and a one- or two-sentence `description`. Push to `main`.

Covers load from [Open Library](https://openlibrary.org). The buy button opens an Amazon.ca book search for the title and author.
