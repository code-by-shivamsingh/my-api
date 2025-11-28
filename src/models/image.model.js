import mongoose from "mongoose";

const imageSchema = new mongoose.Schema({
  name: { type: String, required: true },
    price: { type: String, default: "" },
  images: [
    {
     
      url: { type: String, required: true },
      type: { type: String },
      size: { type: Number },
    },
  ],
});

export default mongoose.model("Image", imageSchema);
