import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const CommentSection = ({ videoId }) => {
  const { token, user } = useContext(AuthContext);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  const fetchComments = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/comments/${videoId}`
      );
      setComments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [videoId]);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      await axios.post(
        "http://localhost:5000/api/comments",
        { text: newComment, videoId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewComment("");
      fetchComments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/comments/${commentId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchComments();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="comment-section">
      <h3>Comments</h3>
      {user && (
        <div className="add-comment">
          <input
            type="text"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button onClick={handleAddComment}>Post</button>
        </div>
      )}

      <ul>
        {comments.map((c) => (
          <li key={c._id}>
            <strong>{c.userId?.username}</strong>: {c.text}
            {user && c.userId?._id === user._id && (
              <button onClick={() => handleDeleteComment(c._id)}>Delete</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CommentSection;