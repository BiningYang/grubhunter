import mongoose from "mongoose";

const LocationSchema = new mongoose.Schema({
  address: String,
  zipcode: String,
  borough: String,
  cuisine: String,
  grade: String,
  name: String,
  on_wishlist: [String],
  location_id: String,
});

export default mongoose.models.Location ||
  mongoose.model("Location", LocationSchema, "locations");