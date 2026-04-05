import dbConnect from "../index";
import Location from "./model";

export async function getAllLocations() {
  await dbConnect();
  return await Location.find();
}

export async function getLocationById(id) {
  await dbConnect();
  return await Location.findById(id);
}

export async function getWishlistLocations(userId) {
  await dbConnect();
  return await Location.find({ on_wishlist: userId });
}

export async function addToWishlist(locationId, userId) {
  await dbConnect();
  const location = await Location.findById(locationId);

  if (!location) {
    throw new Error("Location not found");
  }

  if (!location.on_wishlist.includes(userId)) {
    location.on_wishlist.push(userId);
    await location.save();
  }

  return location;
}

export async function removeFromWishlist(locationId, userId) {
  await dbConnect();
  const location = await Location.findById(locationId);

  if (!location) {
    throw new Error("Location not found");
  }

  location.on_wishlist = location.on_wishlist.filter(
    (id) => id !== userId
  );

  await location.save();

  return location;
}