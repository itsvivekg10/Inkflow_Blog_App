
import NavBar from '../components/NavBar';
import BlogFeed from '../components/BlogFeed';
import UserDashboard from '../components/UserDashboard';

const BlogMainPage = () => {
  // In real-world, probably check login status, and conditionally show dashboard/feed
  return (
    <div className="min-h-screen bg-[#FBFBFB] font-sans">
      {/* <NavBar /> */}
      {/* Show BlogFeed by default; dashboard link could be in the NavBar or a separate route */}
      <BlogFeed />
      {/* Optional: <UserDashboard /> for user route */}
    </div>
  );
};

export default BlogMainPage;
