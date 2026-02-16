import Video from "../models/Video.js";

// Fetch all videos or filtered by title/category
export const getVideos = async (req, res) => {
  const { search, category } = req.query;
  const filter = {};
  if (search) filter.title = { $regex: search, $options: "i" };
  if (category) filter.category = category;

  try {
    const videos = await Video.find(filter).populate("uploader", "username");
    res.json(videos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get video by ID
export const getVideoById = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id).populate("comments");
    if (!video) return res.status(404).json({ message: "Video not found" });
    res.json(video);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create new video
export const createVideo = async (req, res) => {
  try {
    const video = await Video.create({ ...req.body, uploader: req.user._id });
    res.status(201).json(video);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update video
export const updateVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Video not found" });
    if (video.uploader.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    Object.assign(video, req.body);
    await video.save();
    res.json(video);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete video
export const deleteVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Video not found" });
    if (video.uploader.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    await video.remove();
    res.json({ message: "Video removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};