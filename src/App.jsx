import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import BlogMainPage from "./pages/BlogMainPage";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";
import DashboardLayout from "./pages/DashboardLayout";
import ProfilePage from "./pages/ProfilePage";
import UserDashboard from "./components/UserDashboard";

function App() {


  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
       
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
  <Route path="userprofile" element={<UserDashboard />} />
  <Route path="profile" element={<ProfilePage />} />
  <Route index element={<BlogMainPage />} />
  <Route path=":id" element={<BlogPost />} />
</Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
