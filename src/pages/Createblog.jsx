import { useState } from "react";
import API from "../api/axios";

function CreateBlog() {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post("/blog", {
        title,
        content,
        category,
        tags: tags.split(","),
      });

      alert("Blog created successfully");

      setTitle("");
      setContent("");
      setCategory("");
      setTags("");

    } catch (error) {
      console.log(error);
      alert("Error creating blog");
    }

  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="w-full max-w-lg bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">Create Blog</h2>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-5">

          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:border-blue-500 bg-gray-50"
          />

          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:border-blue-500 bg-gray-50 min-h-[120px] resize-y"
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:border-blue-500 bg-gray-50"
          />

          <input
            type="text"
            placeholder="Tags (comma separated)"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:border-blue-500 bg-gray-50"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition duration-200"
          >
            Create Blog
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateBlog;
