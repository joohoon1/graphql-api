import { authors, books, getNextBookId, getNextAuthorId } from "./data.js";
import { GraphQLError } from "graphql";

export const resolvers = {
  Query: {
    books: () => books,

    book: (_, { id }) => {
      const book = books.find((b) => b.id === id);
      if (!book) throw new GraphQLError(`Book with id "${id}" not found`, {
        extensions: { code: "NOT_FOUND" },
      });
      return book;
    },

    authors: () => authors,

    author: (_, { id }) => {
      const author = authors.find((a) => a.id === id);
      if (!author) throw new GraphQLError(`Author with id "${id}" not found`, {
        extensions: { code: "NOT_FOUND" },
      });
      return author;
    },

    booksByGenre: (_, { genre }) =>
      books.filter((b) => b.genre?.toLowerCase() === genre.toLowerCase()),
  },

  Mutation: {
    addAuthor: (_, { name, nationality }) => {
      const newAuthor = { id: getNextAuthorId(), name, nationality };
      authors.push(newAuthor);
      return newAuthor;
    },

    addBook: (_, { title, year, genre, authorId }) => {
      const author = authors.find((a) => a.id === authorId);
      if (!author) throw new GraphQLError(`Author with id "${authorId}" not found`, {
        extensions: { code: "NOT_FOUND" },
      });
      const newBook = { id: getNextBookId(), title, year, genre, authorId };
      books.push(newBook);
      return newBook;
    },

    deleteBook: (_, { id }) => {
      const index = books.findIndex((b) => b.id === id);
      if (index === -1) return false;
      books.splice(index, 1);
      return true;
    },
  },

  // Field resolvers for relationships
  Book: {
    author: (book) => authors.find((a) => a.id === book.authorId),
  },

  Author: {
    books: (author) => books.filter((b) => b.authorId === author.id),
  },
};
