import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function Home() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await API.get("/blog");
      setBlogs(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 bg-gradient-to-br from-blue-50 to-purple-100 shadow-xl rounded-lg min-h-[90vh]">
      <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-500 mb-10 border-b-4 border-blue-400 pb-3 drop-shadow-lg text-center tracking-wide">
        All Blogs
      </h2>

      {blogs.length === 0 ? (
        <div className="text-gray-400 text-center mt-12">No blogs found.</div>
      ) : (
        <div className="space-y-8">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-white bg-opacity-80 hover:bg-blue-50 transition rounded-2xl p-6 shadow-md border border-blue-100 group"
            >
              <Link to={`/blog/${blog._id}`}>
                <h3 className="text-2xl font-semibold text-blue-700 group-hover:text-purple-600 transition-colors mb-2 underline underline-offset-2 decoration-blue-200 hover:decoration-purple-400 cursor-pointer">
                  {blog.title}
                </h3>
              </Link>
              <p className="text-gray-700 text-base">
                {blog.content.substring(0, 100)}
                {blog.content.length > 100 && "..."}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;