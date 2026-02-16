import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import VideoGrid from "../components/VideoGrid.jsx";

const Channel = () => {
  const { user, token } = useContext(AuthContext);
  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);
  const [newVideo, setNewVideo] = useState({
    title: "",
    description: "",
    videoUrl: "",
    thumbnailUrl: "",
    category: "Education",
  });

  // Fetch user's channel
  const fetchChannel = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/channels/user/${user._id}`);
      setChannel(res.data);
      fetchVideos(res.data._id);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch videos for channel
  const fetchVideos = async (channelId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/videos/channel/${channelId}`);
      setVideos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) fetchChannel();
  }, [user]);

  // Add new video
  const handleAddVideo = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/videos",
        { ...newVideo, channelId: channel._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewVideo({
        title: "",
        description: "",
        videoUrl: "",
        thumbnailUrl: "",
        category: "Education",
      });
      fetchVideos(channel._id);
    } catch (err) {
      console.error(err);
    }
  };

  // Delete video
  const handleDeleteVideo = async (videoId) => {
    try {
      await axios.delete(`http://localhost:5000/api/videos/${videoId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchVideos(channel._id);
    } catch (err) {
      console.error(err);
    }
  };

  if (!channel) return <p>Loading channel...</p>;

  return (
    <div className="channel-page">
      <h2>{channel.channelName}</h2>
      <p>{channel.description}</p>

      <div className="add-video">
        <h3>Add New Video</h3>
        <input
          type="text"
          placeholder="Title"
          value={newVideo.title}
          onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Description"
          value={newVideo.description}
          onChange={(e) => setNewVideo({ ...newVideo, description: e.target.value })}
        />
        <input
          type="text"
          placeholder="Video URL"
          value={newVideo.videoUrl}
          onChange={(e) => setNewVideo({ ...newVideo, videoUrl: e.target.value })}
        />
        <input
          type="text"
          placeholder="Thumbnail URL"
          value={newVideo.thumbnailUrl}
          onChange={(e) => setNewVideo({ ...newVideo, thumbnailUrl: e.target.value })}
        />
        <select
          value={newVideo.category}
          onChange={(e) => setNewVideo({ ...newVideo, category: e.target.value })}
        >
          <option>Education</option>
          <option>Music</option>
          <option>Gaming</option>
          <option>News</option>
          <option>Technology</option>
          <option>Comedy</option>
        </select>
        <button onClick={handleAddVideo}>Add Video</button>
      </div>

      <h3>My Videos</h3>
      <VideoGrid videos={videos.map(v => ({ ...v, uploader: user }))} />

      {videos.map((v) => (
        <div key={v._id}>
          <button onClick={() => handleDeleteVideo(v._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Channel;