import mongoose from "mongoose";
import { userSchema, IUserModel, DBUser, cardSchema } from "./schema";
import { authService } from "../service/auth.service";

// Methods For Each Document
userSchema.methods.setPassword = async function (password: string) {
  console.log("Setting password for user: ", this.email);
  this.password = await authService.hashPassword(password);
  return this.save();
};

// Methods For The Collection
userSchema.statics.findByEmail = async function (email: string) {
  console.log("Finding user using email: ", email);
  return this.findOne({ email });
};

export const User = mongoose.model<DBUser, IUserModel>("User", userSchema);
export const Card = mongoose.model("Card", cardSchema);
