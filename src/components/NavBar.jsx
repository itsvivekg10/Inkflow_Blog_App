import React from 'react';
import { Search, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
const NavBar = () => {
  const navigate = useNavigate()
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <h2 className="text-2xl font-bold text-[#0D0F1B]">Inkflow</h2>

        {/* Search Bar (Centered/Right) */}
        <div className="flex items-center gap-6">
          <div className="relative hidden md:block w-72">
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="w-full bg-gray-50 border border-gray-200 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          </div>

          {/* Profile Button */}
          <button 
            className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-blue-600 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            aria-label="User Profile"
         onClick={()=>{
navigate("/dashboard/userprofile")
         }} >
            <User size={20} />
          </button>
        </div>

      </div>
    </header>
  );
}

export default NavBar;