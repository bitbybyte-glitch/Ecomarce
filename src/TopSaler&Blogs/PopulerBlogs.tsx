
import { MessageCircle, ThumbsUp, TrendingUp } from "lucide-react";

const PopularBlogs = () => {
  const blogs = [
    {
      title: "My Amazing Blog Title 1",
      author: "Jordan",
      likes: 142,
      comments: 44,
    },
    {
      title: "My Amazing Blog Title 2",
      author: "John",
      likes: 153,
      comments: 25,
    },
    {
      title: "My Amazing Blog Title 4",
      author: "HuXn",
      likes: 50,
      comments: 14,
    },
  ];

  return (
    <div className="w-96 bg-white rounded-3xl shadow-lg border border-slate-100 p-6 mt-4">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="text-blue-600" size={24} />
        <h2 className="text-2xl font-bold text-slate-800">
          Popular Blogs
        </h2>
      </div>

      {/* Blog List */}
      <div className="space-y-4">
        {blogs.map((blog, index) => (
          <div
            key={index}
            className="group p-4 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-md transition-all duration-300 cursor-pointer border border-transparent hover:border-blue-100"
          >
            {/* Rank Badge */}
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-slate-800 group-hover:text-blue-600 transition">
                {blog.title}
              </h3>

              <span className="text-xs font-bold bg-linear-to-r from-blue-500 to-purple-500 text-white px-2 py-1 rounded-full">
                #{index + 1}
              </span>
            </div>

            <p className="text-sm text-slate-500 mt-1">
              Published by{" "}
              <span className="font-medium text-slate-700">
                {blog.author}
              </span>
            </p>

            {/* Stats */}
            <div className="flex items-center gap-5 mt-4">
              <div className="flex items-center gap-1 text-slate-500">
                <ThumbsUp size={16} />
                <span>{blog.likes}</span>
              </div>

              <div className="flex items-center gap-1 text-slate-500">
                <MessageCircle size={16} />
                <span>{blog.comments}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <button className="w-full mt-6 py-3 rounded-2xl bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold hover:opacity-90 transition">
        View All Blogs
      </button>
    </div>
  );
};

export default PopularBlogs;
