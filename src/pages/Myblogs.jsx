import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function MyBlogs() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchMyBlogs();
    // eslint-disable-next-line
  }, []);

  // Fetching my blogs
  const fetchMyBlogs = async () => {
    try {
      const res = await API.get("/blog/my-blogs");
      setBlogs(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Deleting a blog
  const deleteBlog = async (id) => {
    try {
      await API.delete(`/blog/${id}`);
      alert("Blog deleted");
      fetchMyBlogs(); // refresh list
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-100 min-h-screen py-12 px-4 flex flex-col items-center">
      <div className="w-full max-w-3xl mx-auto">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-500 mb-10 tracking-tight drop-shadow text-center">
          My Blogs
        </h2>

        {blogs.length === 0 && (
          <div className="flex items-center justify-center min-h-[30vh] text-lg text-gray-500 font-medium">
            You haven't created any blogs yet.
          </div>
        )}

        <div className="flex flex-col gap-8">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-white rounded-xl shadow-md p-7 border border-blue-100 transition hover:shadow-lg"
            >
              <div className="flex justify-between items-start mb-2">
                <Link to={`/blog/${blog._id}`}>
                  <h3 className="text-2xl font-bold text-blue-700 hover:underline mb-1 transition">
                    {blog.title}
                  </h3>
                </Link>
                <button
                  onClick={() => deleteBlog(blog._id)}
                  className="text-red-600 hover:bg-red-100 hover:text-red-800 px-3 py-1 rounded-lg font-semibold text-sm ml-3 transition"
                  title="Delete blog"
                >
                  Delete
                </button>
              </div>
              <p className="text-gray-700 text-base mb-2 line-clamp-3">
                {blog.content}
              </p>
              <div className="text-sm text-gray-400 italic flex gap-4">
                {blog.category && (
                  <span>
                    <b className="text-blue-500 font-medium not-italic">Category:</b> {blog.category}
                  </span>
                )}
                {Array.isArray(blog.tags) && blog.tags.length > 0 && (
                  <span>
                    <b className="text-purple-500 font-medium not-italic">Tags:</b>{" "}
                    {blog.tags.join(", ")}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyBlogs;