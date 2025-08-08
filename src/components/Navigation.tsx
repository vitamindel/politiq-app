import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  User,
  TrendingUp,
  Zap
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { CursorGlow } from './CursorGlow';
interface NavigationProps {
  isHomepage?: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ isHomepage = false }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Always dark mode
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  // Removed dark mode toggle

  const navItems = [
    { path: '/', label: 'Home', icon: Home, scrollId: 'hero' },
    { path: '/', label: 'About', icon: User, scrollId: 'about' },
    { path: '/features', label: 'Features', icon: TrendingUp, scrollId: 'features' },
    { path: '/how-it-works', label: 'How It Works', icon: Zap, scrollId: 'how-it-works' },
    { path: '/contact', label: 'Contact', icon: User, scrollId: 'contact' }
  ];

  const appNavItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/settings', label: 'Settings', icon: Settings }
  ];

  if (isHomepage) {
    return (
      <>
        <CursorGlow />
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="fixed top-4 left-0 right-0 z-50 flex justify-center"
        >
        <div className="glass-nav rounded-full px-6 py-3 shadow-2xl">
          <div className="flex items-center justify-between space-x-8">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                PolitIQ
              </span>
            </Link>

            {/* Desktop Navigation + Auth Buttons (aligned right) */}
            <div className="hidden md:flex items-center space-x-6 ml-auto">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    const el = document.getElementById(item.scrollId || 'hero');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    } else if (location.pathname !== '/') {
                      // Only navigate if we're not already on the homepage
                      navigate('/', { state: { scrollTo: item.scrollId } });
                    }
                  }}
                  className={`text-white/80 hover:text-white transition-colors text-sm font-medium ml-0`}
                  style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  {item.label}
                </button>
              ))}
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    className="bg-white text-dark-900 px-4 py-2 rounded-full text-sm font-medium hover:bg-white/90 transition-colors ml-4"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-white/80 hover:text-white transition-colors p-2 ml-2"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-white/80 hover:text-white transition-colors text-sm font-medium ml-4"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-white text-dark-900 px-4 py-2 rounded-full text-sm font-medium hover:bg-white/90 transition-colors ml-2"
                  >
                    Start Now
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white/80 hover:text-white transition-colors"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden mt-4 pt-4 border-t border-white/20"
            >
              <div className="flex flex-col space-y-3">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => {
                      setIsMenuOpen(false);
                      const el = document.getElementById(item.scrollId || 'hero');
                      if (el) {
                        el.scrollIntoView({ behavior: 'smooth' });
                      } else if (location.pathname !== '/') {
                        // Only navigate if we're not already on the homepage
                        navigate('/', { state: { scrollTo: item.scrollId } });
                      }
                    }}
                    className={`text-white/80 hover:text-white transition-colors text-sm font-medium`}
                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-3 border-t border-white/20">
                  {user ? (
                    <div className="flex flex-col space-y-3">
                      <Link
                        to="/dashboard"
                        onClick={() => setIsMenuOpen(false)}
                        className="bg-white text-dark-900 px-4 py-2 rounded-full text-sm font-medium hover:bg-white/90 transition-colors text-center"
                      >
                        Dashboard
                      </Link>
                      <button
                        onClick={() => {
                          handleLogout();
                          setIsMenuOpen(false);
                        }}
                        className="text-white/80 hover:text-white transition-colors text-sm font-medium"
                      >
                        Logout
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col space-y-3">
                      <Link
                        to="/login"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-white/80 hover:text-white transition-colors text-sm font-medium"
                      >
                        Login
                      </Link>
                      <Link
                        to="/signup"
                        onClick={() => setIsMenuOpen(false)}
                        className="bg-white text-dark-900 px-4 py-2 rounded-full text-sm font-medium hover:bg-white/90 transition-colors text-center"
                      >
                        Start Now
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.nav>
      </>
    );
  }

  // App Navigation (for dashboard/settings pages) - Now using pill design
  return (
    <>
      <CursorGlow />
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-4 left-0 right-0 z-50 flex justify-center"
      >
      <div className="glass-nav rounded-full px-6 py-3 shadow-2xl">
        <div className="flex items-center justify-between space-x-8">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">
              PolitIQ
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {appNavItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-white/80 hover:text-white transition-colors text-sm font-medium ${
                  location.pathname === item.path ? 'text-white' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* User Menu (no dark mode toggle) */}
          <div className="hidden md:flex items-center space-x-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <button
                onClick={handleLogout}
                className="text-white/80 hover:text-white transition-colors p-2"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-white/80 hover:text-white transition-colors"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-4 pt-4 border-t border-white/20"
          >
            <div className="flex flex-col space-y-3">
              {appNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-white/80 hover:text-white transition-colors text-sm font-medium ${
                    location.pathname === item.path ? 'text-white' : ''
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="text-white/80 hover:text-white transition-colors text-sm font-medium text-left"
              >
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
    </>
  );
};

export default Navigation;