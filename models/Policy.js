import mongoose from "mongoose";

const PolicySchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number
});

export default mongoose.model("Policy", PolicySchema);
