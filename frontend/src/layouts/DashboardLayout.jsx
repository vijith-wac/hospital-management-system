// src/layouts/DashboardLayout.jsx
import { useNavigate } from "react-router-dom";

const DashboardLayout = ({ children, menuItems }) => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg">
        <div className="p-6 text-xl font-bold text-blue-600 border-b">
          HMS Dashboard
        </div>
        <nav className="mt-6">
          <ul className="space-y-2">
            {menuItems.map((item, idx) => (
              <li
                key={idx}
                className="px-6 py-2 cursor-pointer hover:bg-blue-50 hover:text-blue-600 transition rounded-md"
                onClick={() => navigate(item.path)}
              >
                {item.label}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="flex items-center justify-between bg-white shadow px-6 py-4">
          <h1 className="text-lg font-semibold capitalize">{role} Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
          >
            Logout
          </button>
        </header>

        {/* Content */}
        <main className="p-6 flex-1">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
