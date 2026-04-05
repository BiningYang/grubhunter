import mongoose from "mongoose";

const locationSchema = new mongoose.Schema({
  address: String,
  zipcode: String,
  borough: String,
  cuisine: String,
  grade: String,
  name: String,
  on_wishlist: [String],
  location_id: String,
});

export default locationSchema;