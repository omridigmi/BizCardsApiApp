import mongoose, { Schema } from "mongoose";
import { Card } from "../../validations";
import { addressSchema } from "./address";
import { imageSchema } from "./image";

export type DBCard = Card & {
  userId: string;
  bizNumber: number;
  likes: Array<string>;
  createdAt?: Date;
  _id: unknown;
};

export const cardSchema = new Schema<DBCard>({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  description: { type: String, required: true },
  phone: {
    type: String,
    minlength: 9,
    maxlength: 15,
    required: true,
  },
  email: {
    type: String,
    minlength: 7,
    maxlength: 50,
    required: true,
  },
  web: {
    type: String,
    required: true,
  },
  address: { type: addressSchema, required: true },
  image: {
    type: imageSchema,
  },
  userId: { type: String, required: true },

  bizNumber: {
    type: Number,
    default: () => Math.round(Math.random() * 1_000_000),
    unique: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

  likes: [{ type: String }],
}); 