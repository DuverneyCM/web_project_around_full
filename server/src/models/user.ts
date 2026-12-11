import mongoose from "mongoose";

const imageRegex: RegExp =
  /^https?:\/\/(?:www\.)?[a-zA-Z0-9\-._~:/?#[\]@!$&'()*+,;=%]+\.(jpg|jpeg|png|gif|webp)$/i;

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  about: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  avatar: {
    type: String,
    required: true,
    validate: {
      validator(url: string) { return imageRegex.test(url)},
      message: "Invalid URL"
    },
  },
});

const User = mongoose.model("User", userSchema);

export default User;

export type UserData = mongoose.InferSchemaType<typeof userSchema>;
export type UserDocument = mongoose.HydratedDocument<UserData>;