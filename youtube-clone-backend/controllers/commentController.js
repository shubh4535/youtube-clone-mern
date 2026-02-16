import Comment from "../models/Comment.js";
import Video from "../models/Video.js";

// Add a comment
export const addComment = async (req, res) => {
  try {
    const { text, videoId } = req.body;
    const comment = await Comment.create({
      text,
      userId: req.user._id,
      videoId,
      timestamp: new Date(),
    });

    const video = await Video.findById(videoId);
    video.comments.push(comment._id);
    await video.save();

    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get comments for a video
export const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ videoId: req.params.videoId }).populate(
      "userId",
      "username avatar"
    );
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update comment
export const updateComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: "Comment not found" });
    if (comment.userId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    comment.text = req.body.text;
    await comment.save();
    res.json(comment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete comment
export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: "Comment not found" });
    if (comment.userId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    await comment.remove();
    res.json({ message: "Comment removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};