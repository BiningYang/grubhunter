export const locationMutations = `
  type Mutation {
    addWishlist(locationId: String, user_id: String): Location
    removeWishlist(locationId: String, user_id: String): Location
  }
`;