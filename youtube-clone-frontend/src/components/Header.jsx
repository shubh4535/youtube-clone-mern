import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = ({ onSearch, toggleSidebar }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="header">
      {/* Left Section */}
      <div className="header-left">
        <button className="hamburger" onClick={toggleSidebar}>
          ☰
        </button>

        <Link to="/" className="logo">
          MyTube
        </Link>
      </div>

      {/* Middle Section - Search */}
      <form className="search-bar" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          placeholder="Search videos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit">🔍</button>
      </form>

      {/* Right Section */}
      <div className="header-right">
        {user ? (
          <>
            <span className="username">Hi, {user.username}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login">
            <button>Sign In</button>
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;