
import { timeStamp } from "console";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String
}, { timestamps: true });

export default mongoose.models.User || mongoose.model("User", userSchema);
