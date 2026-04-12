import {
  addToWishlist,
  removeFromWishlist,
} from "../../mongoose/locations/services";
import { authGuard } from "../../middleware/auth-guards";

export const locationMutationResolvers = {
  addWishlist: async (_, param, context) => {
    const guard = authGuard(param, context);

    if (guard !== true) {
      throw guard;
    }

    return await addToWishlist(param.locationId, param.user_id);
  },

  removeWishlist: async (_, param, context) => {
    const guard = authGuard(param, context);

    if (guard !== true) {
      throw guard;
    }

    return await removeFromWishlist(param.locationId, param.user_id);
  },
};