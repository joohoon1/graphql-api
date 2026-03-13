# GraphQL API

An example GraphQL API service built with [Apollo Server](https://www.apollographql.com/docs/apollo-server/) and Node.js, featuring a Books & Authors domain with in-memory data.

## Prerequisites

- Node.js 18+
- npm

## Getting Started

```bash
npm install
npm start
```

The server will start at `http://localhost:8080`. Open it in your browser to access the **Apollo Sandbox** — an interactive GraphQL explorer.

For development with auto-reload:

```bash
npm run dev
```

## Project Structure

```
graphql-api/
├── src/
│   ├── index.js      # Server entry point
│   ├── schema.js     # GraphQL type definitions
│   ├── resolvers.js  # Query, Mutation, and field resolvers
│   └── data.js       # In-memory data store
└── package.json
```

## Schema

### Types

```graphql
type Book {
  id: ID!
  title: String!
  year: Int
  genre: String
  author: Author!
}

type Author {
  id: ID!
  name: String!
  nationality: String
  books: [Book!]!
}
```

### Queries

| Query | Arguments | Description |
|---|---|---|
| `books` | — | List all books |
| `book` | `id: ID!` | Get a book by ID |
| `authors` | — | List all authors |
| `author` | `id: ID!` | Get an author by ID |
| `booksByGenre` | `genre: String!` | Filter books by genre |

### Mutations

| Mutation | Arguments | Description |
|---|---|---|
| `addBook` | `title`, `year`, `genre`, `authorId` | Create a new book |
| `addAuthor` | `name`, `nationality` | Create a new author |
| `deleteBook` | `id: ID!` | Delete a book by ID |

## Example Operations

**List all books with their authors:**
```graphql
{
  books {
    id
    title
    year
    genre
    author {
      name
      nationality
    }
  }
}
```

**Get an author and all their books:**
```graphql
{
  author(id: "1") {
    name
    books {
      title
      year
    }
  }
}
```

**Filter by genre:**
```graphql
{
  booksByGenre(genre: "Fantasy") {
    title
    author {
      name
    }
  }
}
```

**Add a new book:**
```graphql
mutation {
  addBook(title: "The Return of the King", year: 1955, genre: "Fantasy", authorId: "3") {
    id
    title
    author {
      name
    }
  }
}
```

**Delete a book:**
```graphql
mutation {
  deleteBook(id: "1")
}
```
