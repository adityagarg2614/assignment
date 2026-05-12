import mongoose, { Schema, model, models } from "mongoose";

const UserSchema = new Schema({
  clerkId: { type: String, required: true, unique: true },
  displayName: { type: String, required: true },
  photoURL: { type: String, default: "" },
  isPremium: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

const User = models.User || model("User", UserSchema);
export default User;
