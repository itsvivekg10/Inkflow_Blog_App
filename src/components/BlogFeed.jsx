import React, { useEffect, useState } from "react";
import { ArrowRight, TrendingUp, AlertCircle, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useFetch from "../customhooks/useFetchApi";

const BlogFeed = () => {
  const [posts, setPosts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const navigate = useNavigate();
  
  // Destructuring load and error from your custom hook
  const { result, load, error } = useFetch("http://localhost:3000/api/profile/post");

  const categories = ["All", "AI Writing", "Strategy", "Marketing", "Automation"];

  useEffect(() => {
    if (result?.posts && Array.isArray(result.posts)) {
      setPosts(result.posts);
    }
  }, [result]);

  const moveToPost = (id) => {
    navigate(`/dashboard/${id}`);
  };

  // 1. LOADING STATE
  if (load) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FBFBFB]">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
        <p className="text-gray-500 font-medium">Fetching latest stories...</p>
      </div>
    );
  }

  // 2. ERROR STATE
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FBFBFB] px-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-red-100 text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Failed to load posts</h2>
          <p className="text-gray-600 mb-6">
            {error?.message || "Something went wrong while connecting to the server. Please check your connection."}
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-[#0D0F1B] text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBFBFB] font-sans">
      <main className="max-w-7xl mx-auto px-4 py-10">
        
        {/* CATEGORY FILTER */}
        <div className="flex gap-4 overflow-x-auto pb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-[#0D0F1B] text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-blue-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* EMPTY STATE (If loading finishes but no posts are found) */}
        {posts.length === 0 && !load && (
          <div className="text-center py-20">
            <p className="text-gray-500">No posts available at the moment.</p>
          </div>
        )}

        {/* FEATURED POST */}
        {posts.length > 0 && (
          <section className="mb-16">
            <div className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="p-8 lg:p-16 flex flex-col justify-center max-w-4xl">
                <span className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                  <TrendingUp size={14} /> Trending Post
                </span>
                <h1 className="text-3xl lg:text-5xl font-extrabold text-[#0D0F1B] mb-6 leading-tight">
                  {posts[0].title}
                </h1>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed line-clamp-4">
                  {posts[0].content}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-700 text-lg">
                      {posts[0].authorName?.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{posts[0].authorName}</p>
                      <p className="text-xs text-gray-500">{new Date(posts[0].createdAt).toDateString()}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => moveToPost(posts[0]._id)}
                    className="bg-[#0D0F1B] text-white px-6 py-3 rounded-full hover:bg-blue-600 transition-all flex items-center gap-2"
                  >
                    Read Full Story <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* POSTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.slice(1).map((post) => (
            <div
              key={post._id}
              className="bg-white rounded-2xl border border-gray-100 p-8 hover:shadow-md transition-shadow group flex flex-col"
            >
              <div className="flex-grow">
                <span className="text-blue-600 text-xs font-bold uppercase">Blog</span>
                <h3 className="text-xl font-bold text-[#0D0F1B] mt-2 mb-3 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm line-clamp-3 mb-6">
                  {post.content}
                </p>
              </div>
              <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">
                  {new Date(post.createdAt).toDateString()}
                </span>
                <span
                  onClick={() => moveToPost(post._id)}
                  className="text-xs font-bold text-[#0D0F1B] flex items-center gap-1 cursor-pointer hover:text-blue-600 transition-colors"
                >
                  Read More <ArrowRight size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default BlogFeed;