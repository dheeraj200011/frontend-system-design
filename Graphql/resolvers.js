export const resolvers = {
  Query: {
    authors: () => {
      return [
        {
          id: 1,
          name: "Dheeraj",
        },
        {
          id: 2,
          name: "Suresh",
        },
      ];
    },

    books: () => {
      return [
        {
          id: 1,
          title: "Book 1",
          publishedYear: 1997,
        },
        {
          id: 2,
          title: "Book 2",
          publishedYear: 1999,
        },
      ];
    },
  },
};
