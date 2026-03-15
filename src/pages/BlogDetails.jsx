import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

function BlogDetails() {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);

    useEffect(() => {
        fetchBlog();
        // eslint-disable-next-line
    }, []);

    const fetchBlog = async () => {
        try {
            const res = await API.get(`/blog/${id}`);
            setBlog(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    if (!blog)
        return (
            <div className="flex items-center justify-center min-h-[60vh] text-lg text-gray-600 font-medium">
                Loading...
            </div>
        );

    return (
        <div className="bg-gradient-to-br from-blue-50 to-purple-100 min-h-screen flex flex-col items-center py-12 px-4">
            <div className="w-full max-w-3xl bg-white bg-opacity-95 rounded-2xl shadow-lg p-10 border border-blue-100">
                <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-500 mb-6 tracking-tight drop-shadow">
                    {blog.title}
                </h1>
                <div className="prose max-w-none mb-6 text-lg text-gray-700 leading-relaxed">
                    {blog.content}
                </div>
                <p className="text-base text-gray-500">
                    <b className="font-semibold text-blue-600">Category: </b>
                    <span className="italic">{blog.category}</span>
                </p>
            </div>
        </div>
    );
}

export default BlogDetails;