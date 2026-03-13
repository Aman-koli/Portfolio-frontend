import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!token) return null; // agar login nahi hai → navbar nahi dikhe

  return (
    <nav className="flex justify-between p-4 bg-black text-white">
      <h1 className="text-xl font-bold">Portfolio Builder</h1>
      <div className="space-x-4">
        <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;