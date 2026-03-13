export const typeDefs = `#graphql
  type Author {
    id: ID!
    name: String!
    nationality: String
    books: [Book!]!
  }

  type Book {
    id: ID!
    title: String!
    year: Int
    genre: String
    author: Author!
  }

  type Query {
    # Book queries
    books: [Book!]!
    book(id: ID!): Book

    # Author queries
    authors: [Author!]!
    author(id: ID!): Author

    # Search
    booksByGenre(genre: String!): [Book!]!
  }

  type Mutation {
    addAuthor(name: String!, nationality: String): Author!
    addBook(title: String!, year: Int, genre: String, authorId: ID!): Book!
    deleteBook(id: ID!): Boolean!
  }
`;
