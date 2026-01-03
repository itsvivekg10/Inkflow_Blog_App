import React, { useEffect, useState } from 'react';
import { 
  Trash2, LogOut, PenTool, BookOpen, Clock, Send, 
  PlusCircle, Sparkles, Loader2, AlertCircle, Users, FileText 
} from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../app/feature/auth/authSlice';
import { addPost } from '../app/feature/post/postSlice';
import { useNavigate } from 'react-router-dom';
import useFetch from '../customhooks/useFetchApi';
import { requestPermission } from '../utils/requestPermission';
const UserDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux & LocalStorage

  const userLocalData = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  // State Management
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [form, setForm] = useState({ title: '', content: '' });

  // AI/Action Specific States
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);

  // Fetch Profile Data
  const fetchUserProfile = async () => {
    if (!userLocalData?.id) return;
    
    setLoading(true);
    setFetchError(null);
    try {
      const response = await fetch(`http://localhost:3000/api/profile/getProfile/${userLocalData.id}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (!response.ok) throw new Error("Failed to fetch profile");
      
      const data = await response.json();
      console.log(data.profile)
      setProfileData(data.profile); // Note: keeping your 'profie' typo from the API response
    } catch (err) {
      console.error("Fetch Error:", err);
      setFetchError(err.message);
    } finally {
      setLoading(false);
    }
  };
console.log("pro",profileData?.userId)
  useEffect(() => {
    fetchUserProfile();
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const handleAiRefine = async () => {
    if (!form.title.trim() || !form.content.trim()) {
      setAiError("Please provide both a title and some content first.");
      return;
    }

    setAiLoading(true);
    setAiError(null);

    try {
      const { refineContent } = await import('../services/aiService');
      const refinedText = await refineContent(form.title, form.content);
      
      if (refinedText) {
        setForm((prev) => ({ ...prev, content: refinedText }));
      }
    } catch (err) {
      setAiError(err.message || "AI Refinement failed.");
    } finally {
      setAiLoading(false);
    }
  };
// console.log("profile",profileData._id)
  const handlePublish = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;

    const postPayload = {
      title: form.title,
      content: form.content,
      author: profileData._id,
      authorName: userLocalData?.name
    };

    try {
      await dispatch(addPost(postPayload)).unwrap();
      setForm({ title: '', content: '' });
      // Refresh the feed after publishing
   requestPermission()
      fetchUserProfile();
    } catch (err) {
      alert("Failed to publish post. Please try again.",err);
    }
  };

  // Render Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f8fafc]">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
        <p className="text-slate-500 font-medium">Loading your dashboard...</p>
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f8fafc] p-4 text-center">
        <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800">Something went wrong</h2>
        <p className="text-slate-500 mb-6">{fetchError}</p>
        <button onClick={fetchUserProfile} className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* Header Section */}
        <header className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 mb-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-xl shadow-indigo-100">
                <span className="text-3xl text-white font-bold">
                  {profileData?.userId?.name?.split(' ').map(n => n[0]).join('') || "U"}
                </span>
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                {profileData?.userId?.name || "Writer"}
              </h1>
              <div className="flex gap-4 mt-2">
                <span className="flex items-center gap-1 text-sm font-semibold text-slate-500">
                  <Users size={16} className="text-indigo-500" /> 
                  {profileData?.followers?.length || 0} Followers
                </span>
                <span className="flex items-center gap-1 text-sm font-semibold text-slate-500">
                  <FileText size={16} className="text-purple-500" /> 
                  {profileData?.post?.length || 0} Posts
                </span>
              </div>
            </div>
          </div>

          <button 
            className="group flex items-center gap-2 px-8 py-3 bg-white border-2 border-slate-100 text-slate-600 hover:text-red-600 hover:border-red-100 rounded-2xl font-bold transition-all" 
            onClick={handleLogout}
          >
            <LogOut size={18} /> Sign Out
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Sidebar / Form */}
          <aside className="lg:col-span-4 lg:sticky lg:top-8 h-fit">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-900 p-6 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <PenTool size={20} className="text-indigo-400" />
                  <h3 className="text-white font-bold text-lg">New Post</h3>
                </div>
              </div>

              <form onSubmit={handlePublish} className="p-6 space-y-6">
                {aiError && (
                  <div className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-xl flex items-center gap-2 text-sm">
                    <AlertCircle size={16} />
                    {aiError}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-2 ml-1">Title</label>
                  <input
                    type="text"
                    placeholder="Enter subject..."
                    className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:border-indigo-500 outline-none transition-all"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-2 ml-1">Content</label>
                  <textarea
                    rows="8"
                    placeholder="Write your story..."
                    className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:border-indigo-500 outline-none resize-none transition-all"
                    value={form.content}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                  />
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={handleAiRefine}
                    disabled={aiLoading}
                    className="w-full flex items-center justify-center gap-2 bg-indigo-50 text-indigo-700 font-bold py-3 rounded-2xl hover:bg-indigo-100 transition-all border border-indigo-200 disabled:opacity-50"
                  >
                    {aiLoading ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
                    {aiLoading ? "Gemini is writing..." : "Make Concise with AI"}
                  </button>

                  <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-indigo-100 transition-all">
                    <Send size={18} />
                    Publish to Feed
                  </button>
                </div>
              </form>
            </div>
          </aside>

          {/* Main Feed */}
          <section className="lg:col-span-8">
            <h2 className="text-2xl font-black text-slate-900 mb-8">Your Recent Activity</h2>
            <div className="grid gap-6">
              {profileData?.post && profileData.post.length > 0 ? (
                [...profileData.post].reverse().map((blog) => (
                  <article key={blog._id} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group hover:border-indigo-200 transition-all">
                    <div className="flex justify-between items-start gap-6">
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 text-xs font-bold text-indigo-500 uppercase tracking-wider mb-2">
                          <Clock size={14} />
                          {blog.createdAt ? new Date(blog.createdAt).toLocaleDateString(undefined, { 
                            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                          }) : 'Just now'}
                        </div>
                        <h4 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                          {blog.title}
                        </h4>
                        <p className="text-slate-600 leading-relaxed line-clamp-4 whitespace-pre-wrap">
                          {blog.content}
                        </p>
                      </div>
                      <button className="p-3 text-slate-300 hover:text-red-500 transition-all md:opacity-0 group-hover:opacity-100">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </article>
                ))
              ) : (
                <div className="py-24 bg-white border-2 border-dashed border-slate-200 rounded-[3rem] text-center">
                  <PlusCircle size={40} className="mx-auto text-slate-300 mb-4" />
                  <p className="text-slate-500 font-medium">No articles yet. Start your first draft!</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;