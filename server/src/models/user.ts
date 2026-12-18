import mongoose from "mongoose";

const imageRegex: RegExp =
  /^https?:\/\/(?:www\.)?[a-zA-Z0-9\-._~:/?#[\]@!$&'()*+,;=%]+\.(jpg|jpeg|png|gif|webp)$/i;

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    default: 'Jacques Cousteau',
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  about: {
    type: String,
    default: 'Explorador',
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  avatar: {
    type: String,
    default: 'https://practicum-content.s3.us-west-1.amazonaws.com/web-lat/avatar.jpg',
    required: true,
    validate: {
      validator(url: string) { return imageRegex.test(url)},
      message: "Invalid URL"
    },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    minlength: 2,
    maxlength: 30,
  },
  passwordHash: {
    type: String,
    required: true,
    select: false,
    minlength: 8,
    maxlength: 255,
  },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;

export type UserData = mongoose.InferSchemaType<typeof userSchema>;
export type UserDocument = mongoose.HydratedDocument<UserData>;