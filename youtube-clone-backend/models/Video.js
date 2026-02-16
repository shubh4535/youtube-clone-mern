import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  videoId: String,
  title: String,
  description: String,
  videoUrl: String,
  thumbnailUrl: String,
  channelId: { type: mongoose.Schema.Types.ObjectId, ref: "Channel" },
  uploader: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  views: Number,
  likes: Number,
  dislikes: Number,
  uploadDate: Date,
  category: String,
  comments: [{ type: mongoose.Schema.Types.ObjectId, ref: "Comment" }],
});

export default mongoose.model("Video", videoSchema);