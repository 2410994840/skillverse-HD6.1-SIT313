// main dashboard page showing stats, quick actions and recent tutorials
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, MessageCircle, BookOpen, Crown, Users, Clock } from 'lucide-react';

const Dashboard = () => {
  const [recentTutorials, setRecentTutorials] = useState([]);

  // dashboard statistics cards data
  const stats = [
    { label: 'Available Tutorials', value: '6', icon: BookOpen, color: 'text-green-600' },
    { label: 'AI Mentor', value: '24/7', icon: MessageCircle, color: 'text-purple-600' },
    { label: 'Categories', value: '6', icon: Play, color: 'text-blue-600' },
    { label: 'Active Users', value: '100+', icon: Users, color: 'text-orange-600' },
  ];

  // sample tutorial data for recent tutorials section
  const allTutorials = [
    {
      id: 1,
      title: 'React Hooks Complete Guide',
      description: 'Master React Hooks from basics to advanced patterns. Learn useState for state management, useEffect for side effects, useContext for global state.',
      category: 'React',
      youtubeId: 'O6P86uwfdR0',
      duration: '25:30',
      views: 3250,
      uploadedAt: new Date('2024-01-15')
    },
    {
      id: 2,
      title: 'JavaScript ES6+ Modern Features',
      description: 'Comprehensive guide to modern JavaScript features including arrow functions, destructuring, spread operator, template literals, async/await.',
      category: 'JavaScript',
      youtubeId: 'nZ1DMMsyVyI',
      duration: '32:15',
      views: 2890,
      uploadedAt: new Date('2024-01-10')
    },
    {
      id: 3,
      title: 'Node.js & Express API Development',
      description: 'Build RESTful APIs from scratch using Node.js and Express. Learn routing, middleware, authentication with JWT.',
      category: 'Node.js',
      youtubeId: 'fBNz5xF-Kx4',
      duration: '45:20',
      views: 1950,
      uploadedAt: new Date('2024-01-08')
    }
  ];

  // load recent tutorials on component mount
  useEffect(() => {
    // get the 3 most recent tutorials sorted by upload date
    const recent = allTutorials
      .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt))
      .slice(0, 3);
    setRecentTutorials(recent);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="flex space-x-3">
          <Link to="/tutorials" className="btn-primary">
            Browse Tutorials
          </Link>
          <Link to="/ai-chat" className="btn-secondary">
            Ask AI Mentor
          </Link>
        </div>
      </div>

      {/* platform statistics overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* quick navigation shortcuts */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/tutorials" className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <Play className="w-6 h-6 text-primary-600 mr-3" />
            <span className="font-medium">Browse Tutorials</span>
          </Link>
          <Link to="/ai-chat" className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <MessageCircle className="w-6 h-6 text-purple-600 mr-3" />
            <span className="font-medium">Chat with AI Mentor</span>
          </Link>
        </div>
      </div>

      {/* recently added tutorial previews */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Recent Tutorials</h3>
          <Link to="/tutorials" className="text-primary-600 hover:text-primary-700 font-medium">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentTutorials.map((tutorial) => (
            <Link 
              key={tutorial.id} 
              to="/tutorials"
              className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors cursor-pointer block"
            >
              {/* tutorial thumbnail with youtube preview or placeholder */}
              <div className="relative w-full h-32 bg-gray-200 rounded-lg mb-3 overflow-hidden">
                {tutorial.youtubeId ? (
                  <img
                    src={`https://img.youtube.com/vi/${tutorial.youtubeId}/maxresdefault.jpg`}
                    alt={tutorial.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Play className="w-8 h-8 text-gray-400" />
                  </div>
                )}
                {/* video duration overlay */}
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                  {tutorial.duration}
                </div>
                {/* play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity">
                    <Play className="w-6 h-6 text-white ml-1" />
                  </div>
                </div>
              </div>
              <h4 className="font-medium text-gray-900 mb-1 line-clamp-2">{tutorial.title}</h4>
              <p className="text-sm text-gray-600 mb-2 line-clamp-2">{tutorial.description}</p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs">
                  {tutorial.category}
                </span>
                <span>{tutorial.views} views</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;