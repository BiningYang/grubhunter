import { addToWishlist, removeFromWishlist } from "../../mongoose/locations/services";

export const locationMutationResolvers = {
  addWishlist: async (_, { locationId, user_id }) => {
    return await addToWishlist(locationId, user_id);
  },

  removeWishlist: async (_, { locationId, user_id }) => {
    return await removeFromWishlist(locationId, user_id);
  },
};