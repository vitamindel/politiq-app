import React from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { 
  Clock, 
  ExternalLink, 
  Zap, 
  CheckCircle,
  Brain,
  TrendingUp,
  Shuffle
} from 'lucide-react';
import { NewsArticle } from '../types';
import { useApp } from '../contexts/AppContext';
import { BIAS_COLORS, TONE_COLORS } from '../utils/constants';

interface NewsCardProps {
  article: NewsArticle;
  onAnalyze: (article: NewsArticle) => void;
  onCompare: (article: NewsArticle) => void;
  isSelected?: boolean;
}

const NewsCard: React.FC<NewsCardProps> = ({ 
  article, 
  onAnalyze, 
  onCompare, 
  isSelected = false 
}) => {
  const { selectedArticles } = useApp();
  const isSelectedForComparison = selectedArticles.some(a => a.id === article.id);

  const handleAnalyze = () => {
    onAnalyze(article);
  };

  const handleCompare = () => {
    onCompare(article);
  };

  const getBiasColor = (leaning: string) => {
    return BIAS_COLORS[leaning as keyof typeof BIAS_COLORS] || '#6B7280';
  };

  const getToneColor = (tone: string) => {
    return TONE_COLORS[tone as keyof typeof TONE_COLORS] || '#6B7280';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${
        isSelectedForComparison ? 'ring-2 ring-purple-500' : ''
      }`}
    >
      {/* Article Image */}
      {article.urlToImage && (
        <div className="aspect-video overflow-hidden">
          <img
            src={article.urlToImage}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-6">
        {/* Source and Timestamp */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-blue-400">
              {article.source.name}
            </span>
            {article.analysis && (
              <div className="flex items-center space-x-2">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: getBiasColor(article.analysis.politicalLeaning) }}
                />
                <span className="text-xs text-white/60 capitalize">
                  {article.analysis.politicalLeaning}
                </span>
              </div>
            )}
          </div>
          <div className="flex items-center text-white/60 text-sm">
            <Clock className="w-4 h-4 mr-2" />
            {format(new Date(article.publishedAt), 'MMM d, h:mm a')}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-4 line-clamp-2">
          {article.title}
        </h3>

        {/* Description */}
        <p className="text-white/80 mb-6 line-clamp-3">
          {article.description}
        </p>

        {/* Analysis Results */}
        {article.analysis && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10"
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-white flex items-center">
                <Brain className="w-4 h-4 mr-2 text-blue-400" />
                AI Analysis
              </h4>
              <CheckCircle className="w-4 h-4 text-green-400" />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <span className="text-xs text-white/60">Political Leaning</span>
                <div className="flex items-center space-x-2 mt-1">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: getBiasColor(article.analysis.politicalLeaning) }}
                  />
                  <span className="text-sm font-medium capitalize text-white">
                    {article.analysis.politicalLeaning}
                  </span>
                </div>
              </div>
              <div>
                <span className="text-xs text-white/60">Tone</span>
                <div className="flex items-center space-x-2 mt-1">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: getToneColor(article.analysis.tone) }}
                  />
                  <span className="text-sm font-medium capitalize text-white">
                    {article.analysis.tone.replace('-', ' ')}
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <span className="text-xs text-white/60 mb-2 block">Key Points</span>
              <ul className="text-sm text-white/80 space-y-1">
                {article.analysis.summary.map((point, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-400 mr-2">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-xs text-white/60 mb-2 block">Alternative Framing</span>
              <p className="text-sm text-white/80 italic">
                "{article.analysis.opposingFraming}"
              </p>
            </div>
          </motion.div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col space-y-3">
          {/* Primary Actions */}
          <div className="flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAnalyze}
              disabled={!!article.analysis}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-full transition-all duration-300 ${
                article.analysis
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600'
              }`}
            >
              {article.analysis ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">Analyzed</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  <span className="text-sm font-medium">Analyze</span>
                </>
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCompare}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-full transition-all duration-300 ${
                isSelectedForComparison
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                  : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
              }`}
            >
              <Shuffle className="w-4 h-4" />
              <span className="text-sm font-medium">Compare</span>
            </motion.button>
          </div>

          {/* Read Full Link */}
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 text-white/60 hover:text-white transition-colors py-2 rounded-full hover:bg-white/5"
          >
            <ExternalLink className="w-4 h-4" />
            <span className="text-sm font-medium">Read Full Article</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default NewsCard;