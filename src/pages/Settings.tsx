import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Shield, 
  Palette, 
  Bell, 
  Trash2,
  Save,
  Moon,
  Sun,
  Eye,
  EyeOff
} from 'lucide-react';
import Navigation from '../components/Navigation';
import { useAuth } from '../contexts/AuthContext';
import { TOPICS, NEWS_SOURCES } from '../utils/constants';
import toast from 'react-hot-toast';

const Settings: React.FC = () => {
  const { user, updateUserPreferences } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Form states
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [darkMode, setDarkMode] = useState(user?.preferences?.darkMode || true);
  const [enableAI, setEnableAI] = useState(user?.preferences?.enableAI || true);
  const [favoriteTopics, setFavoriteTopics] = useState(user?.preferences?.favoriteTopics || []);
  const [preferredSources, setPreferredSources] = useState(user?.preferences?.preferredSources || []);

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'preferences', label: 'Preferences', icon: Palette },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell }
  ];

  // Initialize dark mode
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setIsDarkMode(isDark);
    setDarkMode(isDark);
  }, []);

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateUserPreferences({
        darkMode,
        enableAI,
        favoriteTopics,
        preferredSources
      });
      toast.success('Settings saved successfully!');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    setIsDarkMode(newDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const toggleTopic = (topic: string) => {
    setFavoriteTopics(prev => 
      prev.includes(topic) 
        ? prev.filter(t => t !== topic)
        : [...prev, topic]
    );
  };

  const toggleSource = (source: string) => {
    setPreferredSources(prev => 
      prev.includes(source) 
        ? prev.filter(s => s !== source)
        : [...prev, source]
    );
  };

  return (
    <div className="min-h-screen gradient-bg">
      <Navigation />
      
      <div className="pt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold text-white mb-4"
            >
              Settings
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/80"
            >
              Manage your account preferences and privacy settings
            </motion.p>
          </div>

          <div className="glass-card rounded-2xl overflow-hidden">
            {/* Tab Navigation */}
            <div className="border-b border-white/20">
              <nav className="flex space-x-8 px-6">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
                        activeTab === tab.id
                          ? 'border-blue-400 text-blue-400'
                          : 'border-transparent text-white/60 hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'profile' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                      Profile Information
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">
                          Display Name
                        </label>
                        <input
                          type="text"
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-white/60"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          value={user?.email || ''}
                          disabled
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white/60"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'preferences' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  {/* Appearance */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                      Appearance
                    </h3>
                    
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex items-center space-x-3">
                        {darkMode ? <Moon className="w-5 h-5 text-white" /> : <Sun className="w-5 h-5 text-white" />}
                        <div>
                          <p className="font-medium text-white">
                            Dark Mode
                          </p>
                          <p className="text-sm text-white/60">
                            Switch between light and dark themes
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={toggleDarkMode}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          darkMode ? 'bg-blue-500' : 'bg-white/20'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            darkMode ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* AI Analysis */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                      AI Analysis
                    </h3>
                    
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex items-center space-x-3">
                        {enableAI ? <Eye className="w-5 h-5 text-white" /> : <EyeOff className="w-5 h-5 text-white" />}
                        <div>
                          <p className="font-medium text-white">
                            Enable AI Analysis
                          </p>
                          <p className="text-sm text-white/60">
                            Automatically analyze articles for bias and tone
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setEnableAI(!enableAI)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          enableAI ? 'bg-blue-500' : 'bg-white/20'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            enableAI ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Favorite Topics */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                      Favorite Topics
                    </h3>
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {TOPICS.map((topic) => (
                        <button
                          key={topic}
                          onClick={() => toggleTopic(topic)}
                          className={`p-3 rounded-lg border-2 transition-colors ${
                            favoriteTopics.includes(topic)
                              ? 'border-blue-500 bg-blue-500/20 text-blue-400'
                              : 'border-white/20 text-white/80 hover:border-white/40 hover:text-white'
                          }`}
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Preferred Sources */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                      Preferred Sources
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {NEWS_SOURCES.map((source) => (
                        <button
                          key={source}
                          onClick={() => toggleSource(source)}
                          className={`p-3 rounded-lg border-2 text-left transition-colors ${
                            preferredSources.includes(source)
                              ? 'border-blue-500 bg-blue-500/20 text-blue-400'
                              : 'border-white/20 text-white/80 hover:border-white/40 hover:text-white'
                          }`}
                        >
                          {source}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'privacy' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                      Privacy Settings
                    </h3>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                        <h4 className="font-medium text-white mb-2">
                          Data Collection
                        </h4>
                        <p className="text-sm text-white/80 mb-3">
                          We collect minimal data to improve your experience. Your reading preferences and analysis history are stored securely.
                        </p>
                        <button className="text-blue-400 text-sm hover:underline">
                          View Privacy Policy
                        </button>
                      </div>
                      
                      <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                        <h4 className="font-medium text-white mb-2">
                          Data Export
                        </h4>
                        <p className="text-sm text-white/80 mb-3">
                          Download all your data including preferences, analysis history, and account information.
                        </p>
                        <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full hover:from-blue-600 hover:to-purple-600 transition-all duration-300">
                          Export Data
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'notifications' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                      Notification Preferences
                    </h3>
                    
                    <div className="space-y-4">
                      {[
                        { label: 'Breaking News Alerts', description: 'Get notified about major political developments' },
                        { label: 'Analysis Complete', description: 'Receive notifications when AI analysis is finished' },
                        { label: 'Weekly Summary', description: 'Get a weekly digest of your reading activity' },
                        { label: 'New Features', description: 'Be the first to know about new PolitIQ features' }
                      ].map((notification, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                          <div>
                            <p className="font-medium text-white">
                              {notification.label}
                            </p>
                            <p className="text-sm text-white/60">
                              {notification.description}
                            </p>
                          </div>
                          <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-white/20 transition-colors">
                            <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Save Button */}
            <div className="border-t border-white/20 px-6 py-4">
              <div className="flex items-center justify-between">
                <button className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors">
                  <Trash2 className="w-5 h-5" />
                  <span>Delete Account</span>
                </button>
                
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-full hover:from-blue-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                  ) : (
                    <Save className="w-5 h-5" />
                  )}
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;