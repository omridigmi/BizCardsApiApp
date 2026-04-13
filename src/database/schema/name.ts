import { Schema } from "mongoose";
import { Name } from "../../validations";

export const nameSchema = new Schema<Name>({
  first: {
    type: String,
    minlength: 2,
    maxlength: 100,
    required: true,
  },
  middle: {
    type: String,
    minlength: 0,
    maxlength: 100,
    required: false,
    default: "",
  },
  last: {
    type: String,
    minlength: 2,
    maxlength: 100,
    required: true,
  },
});
