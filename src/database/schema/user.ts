import { Schema, Document, Model } from "mongoose";
import { User } from "../../validations";
import { nameSchema } from "./name";
import { addressSchema } from "./address";
import { imageSchema } from "./image";
import { ObjectId } from "mongodb";

/* =========================
   TYPE: DB USER
========================= */
export type DBUser = User & {
  isAdmin?: boolean;
  createdAt?: Date;
  _id: ObjectId;

  // 🔐 login security
  failedLoginAttempts?: number;
  lockUntil?: Date | null;
};

/* =========================
   DOCUMENT METHODS
========================= */
export interface IUserDocument extends DBUser, Document {
  setPassword(password: string): Promise<void>;
}

/* =========================
   MODEL METHODS
========================= */
export interface IUserModel extends Model<IUserDocument> {
  findByEmail(email: string): Promise<IUserDocument>;
}

/* =========================
   SCHEMA
========================= */
export const userSchema = new Schema<DBUser, IUserModel>({
  name: { type: nameSchema, required: true },
  address: { type: addressSchema, required: true },

  image: {
    type: imageSchema,
    required: false,
    default: {
      alt: "user-profile",
      url: "https://picsum.photos/200/300",
    },
  },

  phone: {
    type: String,
    minlength: 9,
    maxlength: 15,
    required: true,
  },

  email: {
    type: String,
    minlength: 7,
    maxlength: 20,
    unique: true,
    required: true,
  },

  password: {
    type: String,
    minlength: 7,
    maxlength: 100,
    select: false,
    required: true,
  },

  isAdmin: {
    type: Boolean,
    default: false,
  },

  isBusiness: {
    type: Boolean,
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

  /* 🔐 LOGIN SECURITY */
  failedLoginAttempts: {
    type: Number,
    default: 0,
  },

  lockUntil: {
    type: Date,
    default: null,
  },
});