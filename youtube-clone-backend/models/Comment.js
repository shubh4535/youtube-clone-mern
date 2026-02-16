import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  text: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  videoId: { type: mongoose.Schema.Types.ObjectId, ref: "Video" },
  timestamp: Date,
});

export default mongoose.model("Comment", commentSchema);