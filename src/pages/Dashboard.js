
import React from "react";
import { useLocation,Link,useNavigate} from "react-router-dom";
import Logout from "../pages/logout.js";
export default function Dashboard() {
  const{state}=useLocation();
  const navigate=useNavigate();
  if(!state){
    navigate("/login");
    return null;
  }
  return (
    <div className="flex h-screen bg-blue-500">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-6 text-xl font-bold border-b">My Dashboard</div>
        <nav className="p-4 space-y-2">
          <Link to="/dashboard" className="block px-4 py-2 rounded hover:bg-gray-200">
            Dashboard
          </Link>
          <Link to="/projects" className="block px-4 py-2 rounded hover:bg-gray-200">
            Projects
          </Link>
          <Link to="/team" className="block px-4 py-2 rounded hover:bg-gray-200">
            Team
          </Link>
          <Link to="/reports" className="block px-4 py-2 rounded hover:bg-gray-200">
            Reports
          </Link>
        </nav>
      </aside>

      
      <main className="flex-1 p-6">
        
        <header className="flex justify-between items-center mb-6">
          <div className="p-6 bg-blue-300">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <Logout />
    </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-bold mb-2">Users</h2>
            <p className="text-gray-600">120 Active Users</p>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-bold mb-2">Projects</h2>
            <p className="text-gray-600">8 Ongoing Projects</p>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-bold mb-2">Reports</h2>
            <p className="text-gray-600">15 Reports Generated</p>
          </div>
        </section>
      </main>
    </div>
  );
}