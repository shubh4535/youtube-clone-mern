import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header.jsx";
import Sidebar from "../components/Sidebar.jsx";
import VideoGrid from "../components/VideoGrid.jsx";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const filters = [
    "All",
    "Education",
    "Music",
    "Gaming",
    "News",
    "Technology",
    "Comedy",
  ];

  const [activeFilter, setActiveFilter] = useState("All");

  // Fetch videos from backend
  const fetchVideos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/videos");
      setVideos(res.data);
      setFilteredVideos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  // Handle filter button click
  const handleFilter = (category) => {
    setActiveFilter(category);
    if (category === "All") {
      setFilteredVideos(videos);
    } else {
      setFilteredVideos(videos.filter((v) => v.category === category));
    }
  };

  // Handle search from header
  const handleSearch = (query) => {
    const searched = videos.filter((v) =>
      v.title.toLowerCase().includes(query.toLowerCase())
    );
    // Apply active category filter on search results
    const final = activeFilter === "All" ? searched : searched.filter((v) => v.category === activeFilter);
    setFilteredVideos(final);
  };

  return (
    <div className="home-page">
      <Header onSearch={handleSearch} />
      <Sidebar isOpen={sidebarOpen} />

      <main>
        <div className="filters">
          {filters.map((f) => (
            <button
              key={f}
              className={f === activeFilter ? "active" : ""}
              onClick={() => handleFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <VideoGrid videos={filteredVideos} />
      </main>
    </div>
  );
};

export default Home;