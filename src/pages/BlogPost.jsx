import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Calendar, ChevronLeft, Heart, MessageCircle, 
  Send, Share2, Bookmark, Link as LinkIcon, 
  Check, Loader2, AlertCircle
} from 'lucide-react';
import useFetch from '../customhooks/useFetchApi';

const BlogPost = () => {
  const { id } = useParams();
  const { result, load, error } = useFetch(`http://localhost:3000/post/${id}`);

  // ✅ ACTUAL POST DATA FROM API
  const post = result?.result;

  // Local State
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isFollowing, setIsFollowing] = useState("");
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([]);

  // Retrieve user safely
  const userString = localStorage.getItem("user");
  const currentUser = userString ? JSON.parse(userString) : null;

  // ✅ SYNC API DATA TO STATE WHEN LOADED
  useEffect(() => {
    if (post) {
      setLikes(post.likes?.length || 0);
      
      // Transform API comments to match UI structure
      const formattedComments = post.comments.map(c => ({
        id: c._id,
        author: c.author?.name || "Anonymous",
        date: new Date(c.createdAt).toLocaleDateString(),
        content: c.comment,
        avatar: (c.author?.name || "A").charAt(0).toUpperCase()
      }));
      
      setComments(formattedComments);
    }
  }, [post,isFollowing]);

  // Reading progress bar logic
  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (height > 0) {
        setScrollProgress((scrollTop / height) * 100);
      }
    };
    window.addEventListener("scroll", updateScrollProgress);
    return () => window.removeEventListener("scroll", updateScrollProgress);
  }, []);
async function followButton(){
  try{
let data = await fetch(`http://localhost:3000/api/profile/followUser`,{
  method:"POST",
  headers:{
    "Content-Type":"Application/json"
  },
  body:JSON.stringify({
userId:currentUser.id,
userIdTofollow:post?.author?.userId
  })
})
let response = data.json()

setIsFollowing(response)
  }catch(err){
    console.log(err)
  }
}
  // ✅ POST COMMENT FUNCTION
  const handlePostComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim() || !currentUser) return;

    try {
      // Note: Changed URL to a generic comment endpoint. 
      // Ensure your backend matches this or update to your specific route.
      const response = await fetch(`http://localhost:3000/post/${currentUser.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          postId: id,
          comment: commentText,
          author: currentUser.id || currentUser._id // Handling both id/ _id
        })
      });

      const data = await response.json();

      if (data.success) {
        // Add new comment to top of the list locally
        const newCommentObj = {
          // id: Date.now(), // Fallback ID
          author: currentUser.name || "Me",
          date: "Just now",
          content: commentText,
          avatar: (currentUser.name || "U").charAt(0).toUpperCase()
        };

        setComments([newCommentObj, ...comments]);
        setCommentText("");
      }
    } catch (err) {
      console.error("Failed to post comment:", err);
    }
  };
console.log("debug",post?.author?.userId==currentUser.id)
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (load) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
        <p className="text-gray-500 font-medium">Fetching the latest story...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-6">
        <AlertCircle className="w-12 h-12 text-red-500" />
        <h2 className="text-2xl font-bold">Something went wrong</h2>
        <p className="text-gray-500">{error.message || "Unable to load post"}</p>
        <button onClick={() => window.location.reload()} className="px-6 py-2 bg-black text-white rounded-full font-bold">
          Retry
        </button>
      </div>
    );
  }

  if (!post) return null;

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <div className="fixed top-0 left-0 w-full h-1 z-50 bg-gray-100">
        <div className="h-full bg-gradient-to-r from-blue-600 to-purple-500" style={{ width: `${scrollProgress}%` }} />
      </div>

      <nav className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between">
          <button onClick={() => window.history.back()} className="flex items-center gap-1 text-gray-600 font-semibold">
            <ChevronLeft size={18} /> Back
          </button>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button onClick={() => setShowShareMenu(!showShareMenu)} className="p-2 rounded-full hover:bg-gray-100">
                <Share2 size={18} />
              </button>
              {showShareMenu && (
                <div className="absolute right-0 mt-2 bg-white shadow-xl rounded-xl p-2 w-52">
                  <button onClick={handleCopyLink} className="flex justify-between items-center w-full p-2 rounded-lg hover:bg-gray-50">
                    <span>{copied ? "Copied!" : "Copy Link"}</span>
                    {copied ? <Check size={16} className="text-green-500" /> : <LinkIcon size={16} />}
                  </button>
                </div>
              )}
            </div>
            <button className="p-2 rounded-full hover:bg-gray-100"><Bookmark size={18} /></button>
          </div>
        </div>
      </nav>

      <article className="max-w-3xl mx-auto px-6 pt-16 pb-32">
        <header className="mb-12">
          <div className="flex gap-4 items-center mb-6">
            <span className="text-sm text-gray-500 flex items-center gap-1">
              <Calendar size={14} />
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
          </div>

          <h1 className="text-5xl font-black mb-10 capitalize">{post.title}</h1>

          <div className="flex items-center gap-4 border-y py-6">
            <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
              {post.authorName?.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold">{post.authorName}</span>
                {/* {currentUser.id===} */}
                {post?.author?.userId!==currentUser.id?  <button
                  onClick={followButton}
                  className={`text-xs px-3 py-1 rounded-full border font-bold ${isFollowing ? "bg-black text-white" : "text-blue-600 border-blue-600 cursor-pointer"}`}
                >
                  {post?.author?.followers?.includes(currentUser.id)?"Following" : "Follow"}
                </button>:""}
              
              </div>
              <p className="text-sm text-gray-500">Author</p>
            </div>
          </div>
        </header>

        <div className="prose prose-lg max-w-none whitespace-pre-wrap mb-20 text-gray-800 leading-relaxed">
          {post.content}
        </div>

        <section id="comments" className="border-t pt-14">
          <h3 className="text-2xl font-black mb-8">
            Responses <span className="text-gray-400">{comments.length}</span>
          </h3>

          {currentUser ? (
            <form onSubmit={handlePostComment} className="bg-white p-6 rounded-xl mb-10 shadow-sm border">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write your thoughts..."
                className="w-full resize-none outline-none text-lg min-h-[100px]"
              />
              <div className="flex justify-end mt-4">
                <button
                  type="submit"
                  disabled={!commentText.trim()}
                  className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold flex items-center gap-2 disabled:opacity-50"
                >
                  <Send size={16} /> Respond
                </button>
              </div>
            </form>
          ) : (
            <p className="mb-10 text-gray-500 italic">Please log in to leave a response.</p>
          )}

          <div className="space-y-8">
            {comments.map((c) => (
              <div key={c.id} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 bg-neutral-800 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {c.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{c.author}</p>
                    <p className="text-xs text-gray-500">{c.date}</p>
                  </div>
                </div>
                <p className="pl-12 text-gray-700">{c.content}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Floating actions */}
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-2xl border flex gap-3 z-50">
          <button
            onClick={() => {
        post.likes.push(currentUser.id)
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${isLiked ? "text-red-500 bg-red-50" : "text-gray-600 hover:bg-gray-50"}`}
          >
            <Heart size={18} className={isLiked ? "fill-red-500" : ""} />
            <span className="font-bold">{likes}</span>
          </button>

          <button
            onClick={() => document.getElementById("comments")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-full transition-colors"
          >
            <MessageCircle size={18} />
            <span className="font-bold">{comments.length}</span>
          </button>
        </div>
      </article>
    </div>
  );
};

export default BlogPost;