// In-memory data store

export const authors = [
  { id: "1", name: "J.K. Rowling", nationality: "British" },
  { id: "2", name: "George R.R. Martin", nationality: "American" },
  { id: "3", name: "Tolkien", nationality: "British" },
];

export const books = [
  {
    id: "1",
    title: "Harry Potter and the Philosopher's Stone",
    year: 1997,
    genre: "Fantasy",
    authorId: "1",
  },
  {
    id: "2",
    title: "Harry Potter and the Chamber of Secrets",
    year: 1998,
    genre: "Fantasy",
    authorId: "1",
  },
  {
    id: "3",
    title: "A Game of Thrones",
    year: 1996,
    genre: "Fantasy",
    authorId: "2",
  },
  {
    id: "4",
    title: "The Fellowship of the Ring",
    year: 1954,
    genre: "Fantasy",
    authorId: "3",
  },
];

// Auto-incrementing ID helper
let nextBookId = books.length + 1;
let nextAuthorId = authors.length + 1;

export const getNextBookId = () => String(nextBookId++);
export const getNextAuthorId = () => String(nextAuthorId++);
