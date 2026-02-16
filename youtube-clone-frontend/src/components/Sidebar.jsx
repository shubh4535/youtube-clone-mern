import { Link } from "react-router-dom";

const Sidebar = ({ isOpen }) => {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/channel/1">My Channel</Link></li>
        {/* Add more static links or categories here */}
      </ul>
    </aside>
  );
};

export default Sidebar;