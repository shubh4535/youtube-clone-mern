import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import CommentSection from "../components/CommentSection.jsx";

const VideoPlayer = () => {
  const { id } = useParams();
  const { token } = useContext(AuthContext);

  const [video, setVideo] = useState(null);
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  // Fetch video by ID
  const fetchVideo = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/videos/${id}`);
      setVideo(res.data);
      setLikes(res.data.likes || 0);
      setDislikes(res.data.dislikes || 0);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchVideo();
  }, [id]);

  // Handle like/dislike
  const handleLike = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/videos/${id}`,
        { likes: likes + 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLikes(res.data.likes);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDislike = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/videos/${id}`,
        { dislikes: dislikes + 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setDislikes(res.data.dislikes);
    } catch (err) {
      console.error(err);
    }
  };

  if (!video) return <p>Loading...</p>;

  return (
    <div className="video-player-page">
      <video width="100%" controls>
        <source src={video.videoUrl} type="video/mp4" />
      </video>
      <h2>{video.title}</h2>
      <p>{video.description}</p>
      <p>Channel: {video.uploader?.username}</p>

      <div className="like-dislike">
        <button onClick={handleLike}>👍 {likes}</button>
        <button onClick={handleDislike}>👎 {dislikes}</button>
      </div>

      <CommentSection videoId={id} />
    </div>
  );
};

export default VideoPlayer;