
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user"); // remove logged-in user
    alert("Logged out successfully");
    navigate("/login"); // redirect to login page
  };

  return (
    <button
      onClick={handleLogout}
      className="rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-400"
    >
      Logout
    </button>
  );
}
