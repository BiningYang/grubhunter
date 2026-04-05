export const locationTypeDefs = `
  type Location {
    location_id: String
    name: String
    address: String
    street: String
    zipcode: String
    borough: String
    cuisine: String
    grade: String
    on_wishlist: [String]
  }
`;