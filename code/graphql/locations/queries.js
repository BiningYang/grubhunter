import {
  getAllLocations,
  getLocationById,
  getWishlistLocations,
} from "../../mongoose/locations/services"

export const locationQueryResolvers = {
  allLocations: async () => {
    return await getAllLocations();
  },

  locationsById: async (_, { location_ids }) => {
    return await Promise.all(location_ids.map((id) => getLocationById(id)));
  },

  onUserWishlist: async (_, { user_id }) => {
    return await getWishlistLocations(user_id);
  },
};