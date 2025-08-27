
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Home, LayoutDashboard, Eye, BookText } from "lucide-react";
import { Toaster } from "@/components/ui/toaster";
import { User } from "@/api/entities";

const NavLink = ({ to, icon: Icon, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`
        flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200
        ${isActive ? 'bg-blue-700 text-white' : 'hover:bg-slate-700 text-slate-300 hover:text-white'}
      `}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{children}</span>
    </Link>
  );
};

export default function Layout({ children, currentPageName }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
    } catch (error) {
      // User not authenticated, that's fine for public pages
      setUser(null);
    }
    setIsLoading(false);
  };

  const adminPages = ["Dashboard", "Preview", "Docs"];
  const isAdminPage = adminPages.includes(currentPageName);
  const isAdmin = user && user.role === 'admin';

  // Show sidebar only for admin users on admin pages
  const shouldShowSidebar = isAdminPage && isAdmin;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect non-admin users trying to access admin pages
  if (isAdminPage && !isAdmin) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="bg-red-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <LayoutDashboard className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Admin Access Required</h1>
          <p className="text-slate-600 mb-6">You need admin privileges to access this section.</p>
          <Link to={createPageUrl('LandingPage')}>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Go to Landing Page
            </button>
          </Link>
        </div>
      </div>
    );
  }

  if (!shouldShowSidebar) {
    return (
      <>
        {children}
        <Toaster />
      </>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="w-64 bg-slate-900 text-slate-200 flex flex-col shadow-xl">
        <div className="p-6 flex-1">
          <div className="mb-10">
            <Link to={createPageUrl('LandingPage')} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="bg-blue-600 p-2 rounded-lg shadow-lg">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">White-Label</span>
                <div className="text-xs text-slate-400">Admin Panel</div>
              </div>
            </Link>
          </div>
          
          <nav className="flex flex-col gap-2">
            <NavLink to={createPageUrl('Dashboard')} icon={LayoutDashboard}>
              Dashboard
            </NavLink>
            <NavLink to={createPageUrl('Preview')} icon={Eye}>
              Preview
            </NavLink>
            <NavLink to={createPageUrl('Docs')} icon={BookText}>
              Documentation
            </NavLink>
          </nav>
        </div>
        
        <div className="p-6 border-t border-slate-800">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">
                {user?.full_name?.[0] || 'A'}
              </span>
            </div>
            <div>
              <div className="text-sm font-medium text-white">{user?.full_name || 'Admin'}</div>
              <div className="text-xs text-slate-400">{user?.email}</div>
            </div>
          </div>
          <div className="text-center text-xs text-slate-500">
            Powered by base44
          </div>
        </div>
      </aside>
      
      <main className="flex-1 min-h-screen">
        {children}
        <Toaster />
      </main>
    </div>
  );
}
