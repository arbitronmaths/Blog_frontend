import { Link } from "react-router-dom";

function Navbar() {

  const logout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully");
    window.location.href = "/login";
  }

  return (
    <nav className="flex items-center justify-center space-x-4 px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 shadow-md rounded-lg my-6">
      <Link
        to="/"
        className="text-white font-semibold px-3 py-2 rounded hover:bg-blue-700 transition-colors duration-200"
      >
        Home
      </Link>
      <span className="text-white font-light select-none">|</span>
      <Link
        to="/login"
        className="text-white font-semibold px-3 py-2 rounded hover:bg-blue-700 transition-colors duration-200"
      >
        Login
      </Link>
      <span className="text-white font-light select-none">|</span>
      <Link
        to="/register"
        className="text-white font-semibold px-3 py-2 rounded hover:bg-blue-700 transition-colors duration-200"
      >
        Register
      </Link>
      <span className="text-white font-light select-none">|</span>
      <Link
        to="/create-blog"
        className="text-white font-semibold px-3 py-2 rounded hover:bg-blue-700 transition-colors duration-200"
      >
        Create Blog
      </Link>
      <span className="text-white font-light select-none">|</span>
      <Link
        to="/my-blogs"
        className="text-white font-semibold px-3 py-2 rounded hover:bg-blue-700 transition-colors duration-200"
      >
        My Blogs
      </Link>
      <span className="text-white font-light select-none">|</span>
      <button
        onClick={logout}
        className="text-white font-semibold px-3 py-2 rounded hover:bg-red-600 transition-colors duration-200 focus:outline-none"
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;