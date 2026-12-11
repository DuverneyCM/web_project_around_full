import mongoose from "mongoose";

const imageRegex: RegExp =
  /^https?:\/\/(?:www\.)?[a-zA-Z0-9\-._~:/?#[\]@!$&'()*+,;=%]+\.(jpg|jpeg|png|gif|webp)$/i;

const cardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  link: {
    type: String,
    required: true,
    validate: {
      validator(url: string) { return imageRegex.test(url)},
      message: "Invalid URL"
    },
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  likes: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

const Card = mongoose.model("Card", cardSchema);

export default Card;

export type CardData = mongoose.InferSchemaType<typeof cardSchema>;
export type CardDocument = mongoose.HydratedDocument<CardData>;