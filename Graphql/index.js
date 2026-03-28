import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./typeDefs.js";
import { resolvers } from "./resolvers.js";

const server = new ApolloServer({
  typeDefs, // schema definition
  resolvers, // resolvers
});

// ye expoess app ko create karta hai
// install apollo server as middleware
// prepare app to handle incoming requests

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`server ready at ${url}`);

// next hum type defs banayenge 1
