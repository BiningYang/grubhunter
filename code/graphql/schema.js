import { locationTypeDefs } from "./locations/custom.gql.js";
import { locationQueries } from "./locations/queries.gql.js";
import { locationMutations } from "./locations/mutations.gql.js";

export const typeDefs = `
  ${locationTypeDefs}

  type Query {
    ${locationQueries}
  }

  ${locationMutations}
`;