export const typeDefs = `#graphql
type Author {
id: ID!
name: String!
}

type Books {
id: ID!
title: String!
publishedYear: Int
}

type Query {
authors: [Author]
books: [Books]
}


`;

// jha ! ye aaya wo important hai
// query means fetch the data
// mutation means update the data
