import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Sidebar = ({ isOpen }) => {
  const { user } = useContext(AuthContext);

  return (
    <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        {user && (
          <li>
            <Link to={`/channel/${user._id}`}>My Channel</Link>
          </li>
        )}
      </ul>
    </aside>
  );
};

export default Sidebar;