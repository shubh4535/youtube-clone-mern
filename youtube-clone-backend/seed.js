import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

import User from "./models/User.js";
import Channel from "./models/Channel.js";
import Video from "./models/Video.js";
import Comment from "./models/Comment.js";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected ✅");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log("Deleting old data...");

    await Comment.deleteMany();
    await Video.deleteMany();
    await Channel.deleteMany();
    await User.deleteMany();

    console.log("Old data removed ✅");

    // =========================
    // 1️⃣ CREATE USERS
    // =========================

    const hashedPassword = await bcrypt.hash("123456", 10);

    const users = await User.insertMany([
      {
        username: "john",
        email: "john@example.com",
        password: hashedPassword,
        avatar: "https://i.pravatar.cc/150?img=1",
      },
      {
        username: "sarah",
        email: "sarah@example.com",
        password: hashedPassword,
        avatar: "https://i.pravatar.cc/150?img=2",
      },
      {
        username: "alex",
        email: "alex@example.com",
        password: hashedPassword,
        avatar: "https://i.pravatar.cc/150?img=3",
      },
    ]);

    console.log("Users created ✅");

    const categories = ["Music", "Gaming", "Education", "Tech"];

    // =========================
    // 2️⃣ CREATE CHANNELS
    // =========================

    const channels = [];

    for (let user of users) {
      const channel = await Channel.create({
        channelName: `${user.username}'s Channel`,
        owner: user._id,
        description: `Welcome to ${user.username}'s channel!`,
        channelBanner: "https://via.placeholder.com/1200x300",
        subscribers: Math.floor(Math.random() * 10000),
        videos: [],
      });

      // Link channel to user
      user.channels.push(channel._id);
      await user.save();

      channels.push(channel);
    }

    console.log("Channels created ✅");

    // =========================
    // 3️⃣ CREATE VIDEOS
    // =========================

    const videos = [];

    for (let i = 0; i < channels.length; i++) {
      for (let j = 1; j <= 4; j++) {
        const video = await Video.create({
          videoId: `vid_${i}_${j}`,
          title: `Video ${j} by ${users[i].username}`,
          description: `This is video ${j} uploaded by ${users[i].username}`,
          videoUrl: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
          thumbnailUrl: "https://via.placeholder.com/300x200",
          channelId: channels[i]._id,
          uploader: users[i]._id,
          views: Math.floor(Math.random() * 5000),
          likes: Math.floor(Math.random() * 500),
          dislikes: Math.floor(Math.random() * 50),
          uploadDate: new Date(),
          category: categories[Math.floor(Math.random() * categories.length)],
          comments: [],
        });

        // Link video to channel
        channels[i].videos.push(video._id);
        await channels[i].save();

        videos.push(video);
      }
    }

    console.log("Videos created ✅");

    // =========================
    // 4️⃣ CREATE COMMENTS
    // =========================

    for (let video of videos) {
      for (let i = 0; i < 4; i++) {
        const randomUser =
          users[Math.floor(Math.random() * users.length)];

        const comment = await Comment.create({
          text: `Awesome content! - ${randomUser.username}`,
          userId: randomUser._id,
          videoId: video._id,
          timestamp: new Date(),
        });

        // Link comment to video
        video.comments.push(comment._id);
        await video.save();
      }
    }

    console.log("Comments created ✅");

    console.log("Database Seeded Successfully 🚀");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDatabase();