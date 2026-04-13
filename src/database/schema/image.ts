import { Schema } from "mongoose";
import { Image } from "../../validations";

export const imageSchema = new Schema<Image>({
  alt: {
    type: String,
    minlength: 2,
    maxlength: 100,
    required: true,
  },
  url: {
    type: String,
    minlength: 5,
    maxlength: 255,
    required: true,
  },
});
