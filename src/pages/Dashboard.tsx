import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  RefreshCw, 
  TrendingUp,
  Users,
  Eye,
  ChevronDown,
  X
} from 'lucide-react';
import Navigation from '../components/Navigation';
import NewsCard from '../components/NewsCard';
import BiasMap from '../components/BiasMap';
import CompareMode from '../components/CompareMode';
import { useApp } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { TOPICS } from '../utils/constants';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const {
    articles,
    selectedArticles,
    biasMapPoints,
    comparisonData,
    loading,
    error,
    selectedTopic,
    searchQuery,
    fetchNews,
    analyzeArticle,
    selectArticleForComparison,
    compareArticles,
    clearComparison,
    setSelectedTopic,
    setSearchQuery
  } = useApp();

  const [showFilters, setShowFilters] = useState(false);
  const [activeView, setActiveView] = useState<'feed' | 'map' | 'compare'>('feed');

  useEffect(() => {
    if (selectedArticles.length === 2) {
      compareArticles();
    }
  }, [selectedArticles, compareArticles]);

  const handleRefresh = () => {
    fetchNews(selectedTopic || undefined);
  };

  const handleTopicChange = (topic: string) => {
    setSelectedTopic(topic);
    fetchNews(topic || undefined);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      fetchNews(searchQuery);
    }
  };

  const handleAnalyze = (article: any) => {
    analyzeArticle(article);
  };

  const handleCompare = (article: any) => {
    selectArticleForComparison(article);
  };

  const stats = [
    { label: 'Articles Analyzed', value: articles.length, icon: Eye },
    { label: 'Sources Tracked', value: new Set(articles.map(a => a.source.name)).size, icon: Users },
    { label: 'Topics Covered', value: TOPICS.length, icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen gradient-bg">
      <Navigation />
      
      <div className="pt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold text-white mb-4"
            >
              Welcome back, {user?.displayName || 'User'}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/80"
            >
              Stay informed with AI-powered political news analysis
            </motion.p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 rounded-2xl"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white/60 mb-1">
                        {stat.label}
                      </p>
                      <p className="text-2xl font-bold text-white">
                        {stat.value}
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Controls */}
          <div className="glass-card rounded-2xl p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
              {/* Search */}
              <form onSubmit={handleSearch} className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search political news..."
                    className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-white/60"
                  />
                </div>
              </form>

              {/* Topic Filter */}
              <div className="relative">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center space-x-2 px-6 py-3 bg-white/10 border border-white/20 text-white rounded-full hover:bg-white/20 transition-colors"
                >
                  <Filter className="w-5 h-5" />
                  <span>{selectedTopic || 'All Topics'}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {showFilters && (
                  <div className="absolute right-0 top-full mt-2 w-48 glass-card rounded-2xl border border-white/20 z-10">
                    <div className="p-2">
                      <button
                        onClick={() => {
                          handleTopicChange('');
                          setShowFilters(false);
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-white/10 rounded-lg transition-colors text-white"
                      >
                        All Topics
                      </button>
                      {TOPICS.map((topic) => (
                        <button
                          key={topic}
                          onClick={() => {
                            handleTopicChange(topic);
                            setShowFilters(false);
                          }}
                          className="w-full text-left px-3 py-2 hover:bg-white/10 rounded-lg transition-colors text-white"
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* View Toggle */}
              <div className="flex items-center bg-white/10 p-1 rounded-full border border-white/20">
                <button
                  onClick={() => setActiveView('feed')}
                  className={`px-6 py-2 rounded-full transition-colors ${
                    activeView === 'feed'
                      ? 'bg-white text-dark-900 font-medium'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  Feed
                </button>
                <button
                  onClick={() => setActiveView('map')}
                  className={`px-6 py-2 rounded-full transition-colors ${
                    activeView === 'map'
                      ? 'bg-white text-dark-900 font-medium'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  Map
                </button>
              </div>

              {/* Refresh Button */}
              <button
                onClick={handleRefresh}
                disabled={loading}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full hover:from-blue-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          {/* Comparison Bar */}
          {selectedArticles.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card border border-purple-500/30 rounded-2xl p-6 mb-8"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" />
                  <span className="text-purple-300 font-medium">
                    {selectedArticles.length === 1
                      ? 'Select another article to compare'
                      : `Comparing ${selectedArticles.length} articles`}
                  </span>
                </div>
                <button
                  onClick={clearComparison}
                  className="text-purple-300 hover:text-purple-200 transition-colors p-2"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Error Message */}
          {error && (
            <div className="glass-card border border-red-500/30 rounded-2xl p-6 mb-8">
              <p className="text-red-300">{error}</p>
            </div>
          )}

          {/* Content */}
          <AnimatePresence mode="wait">
            {activeView === 'feed' && (
              <motion.div
                key="feed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {loading && articles.length === 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="glass-card rounded-2xl p-6 animate-pulse">
                        <div className="h-4 bg-white/20 rounded mb-4" />
                        <div className="h-6 bg-white/20 rounded mb-2" />
                        <div className="h-4 bg-white/20 rounded mb-4" />
                        <div className="h-20 bg-white/20 rounded" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                    {articles.map((article) => (
                      <NewsCard
                        key={article.id}
                        article={article}
                        onAnalyze={handleAnalyze}
                        onCompare={handleCompare}
                        isSelected={selectedArticles.some(a => a.id === article.id)}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeView === 'map' && (
              <motion.div
                key="map"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="glass-card rounded-2xl p-6">
                  <BiasMap
                    data={biasMapPoints}
                    onPointClick={(point) => {
                      const article = articles.find(a => a.id === point.id);
                      if (article) {
                        handleCompare(article);
                      }
                    }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Comparison Modal */}
          <AnimatePresence>
            {comparisonData && (
              <CompareMode
                comparisonData={comparisonData}
                onClose={clearComparison}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;