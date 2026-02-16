import Channel from "../models/Channel.js";
import Video from "../models/Video.js";

// Create channel
export const createChannel = async (req, res) => {
  try {
    const { channelName, description, channelBanner } = req.body;
    const newChannel = await Channel.create({
      channelName,
      description,
      channelBanner,
      owner: req.user._id,
      subscribers: 0,
      videos: [],
    });
    res.status(201).json(newChannel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get channel by ID
export const getChannel = async (req, res) => {
  try {
    const channel = await Channel.findById(req.params.id).populate("videos");
    if (!channel) return res.status(404).json({ message: "Channel not found" });
    res.json(channel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update channel
export const updateChannel = async (req, res) => {
  try {
    const channel = await Channel.findById(req.params.id);
    if (!channel) return res.status(404).json({ message: "Channel not found" });
    if (channel.owner.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    Object.assign(channel, req.body);
    await channel.save();
    res.json(channel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete channel
export const deleteChannel = async (req, res) => {
  try {
    const channel = await Channel.findById(req.params.id);
    if (!channel) return res.status(404).json({ message: "Channel not found" });
    if (channel.owner.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    await channel.remove();
    res.json({ message: "Channel removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// New controller: get channel by user ID
export const getChannelByUser = async (req, res) => {
  try {
    const channel = await Channel.findOne({ owner: req.params.userId });
    if (!channel) return res.status(404).json({ error: "Channel not found" });

    // Optional: populate videos
    const videos = await Video.find({ channelId: channel._id });
    res.json({ ...channel._doc, videos });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};