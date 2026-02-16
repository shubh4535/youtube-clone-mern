import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header.jsx";
import Sidebar from "../components/Sidebar.jsx";
import VideoGrid from "../components/VideoGrid.jsx";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Education",
    "Music",
    "Gaming",
    "News",
    "Technology",
    "Comedy",
  ];

  // ✅ Fetch videos from backend
  const fetchVideos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/videos");
      setVideos(res.data);
      setFilteredVideos(res.data);
    } catch (err) {
      console.error("Error fetching videos:", err);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  // ✅ Handle Category Filter
  const handleFilter = (category) => {
    setActiveFilter(category);

    if (category === "All") {
      setFilteredVideos(videos);
    } else {
      const filtered = videos.filter(
        (video) => video.category === category
      );
      setFilteredVideos(filtered);
    }
  };

  // ✅ Handle Search
  const handleSearch = (query) => {
    let searched = videos.filter((video) =>
      video.title.toLowerCase().includes(query.toLowerCase())
    );

    // Apply active category filter after search
    if (activeFilter !== "All") {
      searched = searched.filter(
        (video) => video.category === activeFilter
      );
    }

    setFilteredVideos(searched);
  };

  return (
    <div className="home-page">
      {/* Header */}
      <Header
        onSearch={handleSearch}
        toggleSidebar={() => setSidebarOpen((prev) => !prev)}
      />

      {/* Layout */}
      <div className="home-content">
        <Sidebar isOpen={sidebarOpen} />

        <main className="main-content">
          {/* Filter Buttons */}
          <div className="filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "active" : ""}
                onClick={() => handleFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Video Grid */}
          <VideoGrid videos={filteredVideos} />
        </main>
      </div>
    </div>
  );
};

export default Home;