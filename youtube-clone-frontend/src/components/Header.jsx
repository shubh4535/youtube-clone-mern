import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Header = ({ onSearch }) => {
  const { user, logoutUser } = useContext(AuthContext);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <header className="header">
      <h1 onClick={() => navigate("/")}>YouTube Clone</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search videos..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      {user ? (
        <>
          <span>Hi, {user.username}</span>
          <button onClick={logoutUser}>Logout</button>
        </>
      ) : (
        <button onClick={() => navigate("/login")}>Sign In</button>
      )}
    </header>
  );
};

export default Header;