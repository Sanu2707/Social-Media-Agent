import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const { logout, isAuthenticated, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-md border-b">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-blue-600">
            🚀 AI Social Media Agent
          </Link>

          {isAuthenticated && (
            <div className="flex items-center gap-8">
              {/* Navigation */}
              <div className="flex items-center gap-6">
                <Link
                  to="/"
                  className={`font-medium transition ${
                    location.pathname === "/"
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  Home
                </Link>

                <Link
                  to="/drafts"
                  className={`font-medium transition ${
                    location.pathname.startsWith("/drafts")
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  Drafts
                </Link>
                <Link
    to="/dashboard"
    className={
        location.pathname === "/dashboard"
            ? "text-blue-600 font-semibold"
            : "text-gray-700"
    }
>
    Dashboard
</Link>

                <Link
    to="/calendar"
    className={
        location.pathname === "/calendar"
            ? "text-blue-600 font-semibold"
            : "text-gray-700"
    }
>
    Calendar
</Link>
              </div>

              {/* User Info */}
              <div className="flex items-center gap-3 border-l pl-6">
                <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold shadow">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>

                <div className="leading-tight">
                  <p className="font-semibold text-gray-800">
                    {user?.name || "Loading..."}
                  </p>

                  <p className="text-sm text-gray-500">
                    {user?.email || ""}
                  </p>
                </div>
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 transition-all duration-200 text-white px-5 py-2 rounded-lg font-medium shadow"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Page Content */}
      <main className="max-w-7xl mx-auto p-8">{children}</main>
    </div>
  );
}

export default Layout;