# Virtual bookshelf

The books Nathan Auyeung is reading and has read, in two views:

- **Catalog**: every cover in a 3-column grid; each card's background is a soft blur of its cover that drifts as you scroll. Click a book for its cover, author and description; the title links to Amazon.ca.
- **Scroll**: one book at a time, alternating left and right. The cover swings in, then the title, author, description and an Amazon.ca link appear as you scroll, with the page taking on each book's colour.

Live: https://njauyeung.github.io/virtual-bookshelf/ (`#catalog` or `#scroll` opens a view directly)

## Add a book

Edit `books.js`: add a block to `reading` or `read` with `title`, `author`, `cover` (an Open Library cover id, or `null` for a plain cover in the book's `spine` colours) and a one- or two-sentence `description`. Both views and the book total update automatically. Push to `main`.

Covers load from [Open Library](https://openlibrary.org).
