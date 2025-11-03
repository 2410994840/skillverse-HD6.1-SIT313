// tutorials page displaying video content with search, filter and youtube integration
import React, { useState, useEffect } from 'react';
import { Search, Filter, Play } from 'lucide-react';
import VideoUpload from '../components/VideoUpload';
import VideoPlayer from '../components/VideoPlayer';
import { getVideoThumbnail } from '../utils/cloudinary';

const Tutorials = () => {
  const [tutorials, setTutorials] = useState([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState(null);

  // sample tutorial data with youtube video ids for embedded playback
  const sampleTutorials = [
    {
      id: 1,
      title: 'React Hooks Complete Guide',
      description: 'Master React Hooks from basics to advanced patterns. Learn useState for state management, useEffect for side effects, useContext for global state, and custom hooks for reusable logic.',
      category: 'React',
      youtubeId: 'O6P86uwfdR0', // React Hooks tutorial
      duration: '25:30',
      views: 3250,
      uploadedAt: new Date('2024-01-15')
    },
    {
      id: 2,
      title: 'JavaScript ES6+ Modern Features',
      description: 'Comprehensive guide to modern JavaScript features including arrow functions, destructuring, spread operator, template literals, async/await, modules, and classes.',
      category: 'JavaScript',
      youtubeId: 'nZ1DMMsyVyI', // JavaScript ES6 tutorial
      duration: '32:15',
      views: 2890,
      uploadedAt: new Date('2024-01-10')
    },
    {
      id: 3,
      title: 'Node.js & Express API Development',
      description: 'Build RESTful APIs from scratch using Node.js and Express. Learn routing, middleware, authentication with JWT, database integration with MongoDB.',
      category: 'Node.js',
      youtubeId: 'fBNz5xF-Kx4', // Node.js Express tutorial
      duration: '45:20',
      views: 1950,
      uploadedAt: new Date('2024-01-08')
    },
    {
      id: 4,
      title: 'Firebase Full-Stack Development',
      description: 'Complete Firebase tutorial covering Authentication, Firestore database operations, real-time data sync, cloud functions, hosting, and security rules.',
      category: 'Firebase',
      youtubeId: '9kRgVxULbag', // Firebase tutorial
      duration: '38:45',
      views: 2150,
      uploadedAt: new Date('2024-01-05')
    },
    {
      id: 5,
      title: 'CSS Grid & Flexbox Mastery',
      description: 'Master modern CSS layout techniques with CSS Grid and Flexbox. Learn when to use each, responsive design patterns, and real-world layout examples.',
      category: 'CSS',
      youtubeId: 'jV8B24rSN5o', // CSS Grid & Flexbox tutorial
      duration: '28:10',
      views: 1750,
      uploadedAt: new Date('2024-01-03')
    },
    {
      id: 6,
      title: 'Git & GitHub Workflow for Teams',
      description: 'Professional Git workflow for development teams. Learn branching strategies, pull requests, code reviews, merge conflicts resolution, and GitHub Actions.',
      category: 'DevOps',
      youtubeId: 'RGOj5yH7evk', // Git & GitHub tutorial
      duration: '35:55',
      views: 1420,
      uploadedAt: new Date('2024-01-01')
    }
  ];

  // load tutorial data on component mount
  useEffect(() => {
    // load tutorials from firebase here in production
    setTutorials(sampleTutorials);
  }, []);



  // filter tutorials based on search term and selected category
  const filteredTutorials = tutorials.filter(tutorial => {
    const matchesSearch = tutorial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tutorial.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tutorial.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...new Set(tutorials.map(t => t.category))];

  return (
    <div className="space-y-6">
      {/* page header with title and description */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Video Tutorials</h1>
          <p className="text-gray-600 mt-1">Learn programming through interactive video content</p>
        </div>
      </div>

      {/* search input and category filter controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search tutorials..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category === 'all' ? 'All Categories' : category}
            </option>
          ))}
        </select>
      </div>



      {/* modal popup for youtube video playback */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-bold">{selectedVideo.title}</h2>
              <button
                onClick={() => setSelectedVideo(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="p-4">
              {/* embedded youtube player with autoplay */}
              <div className="aspect-video">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1`}
                  title={selectedVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg"
                ></iframe>
              </div>
              <div className="mt-4">
                <p className="text-gray-600">{selectedVideo.description}</p>
                <div className="flex items-center justify-between mt-2 text-sm text-gray-500">
                  <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full">
                    {selectedVideo.category}
                  </span>
                  <span>{selectedVideo.views} views • {selectedVideo.duration}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* responsive grid layout for tutorial cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTutorials.map(tutorial => (
          <div key={tutorial.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            {/* youtube thumbnail with play overlay */}
            <div className="relative aspect-video bg-gray-100">
              {tutorial.youtubeId ? (
                <img
                  src={`https://img.youtube.com/vi/${tutorial.youtubeId}/maxresdefault.jpg`}
                  alt={tutorial.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Play className="w-12 h-12 text-gray-400" />
                </div>
              )}
              {/* video duration overlay */}
              <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                {tutorial.duration}
              </div>
              {/* centered play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity">
                  <Play className="w-8 h-8 text-white ml-1" />
                </div>
              </div>
            </div>

            {/* tutorial metadata and description */}
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2 line-clamp-2">{tutorial.title}</h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{tutorial.description}</p>
              
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full">
                  {tutorial.category}
                </span>
                <span>{tutorial.views} views</span>
              </div>

              <button
                onClick={() => setSelectedVideo(tutorial)}
                className="w-full mt-4 btn-primary flex items-center justify-center space-x-2"
              >
                <Play className="w-4 h-4" />
                <span>Watch Tutorial</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTutorials.length === 0 && (
        <div className="text-center py-12">
          <Play className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tutorials found</h3>
          <p className="text-gray-500">Try adjusting your search or upload a new tutorial</p>
        </div>
      )}
    </div>
  );
};

export default Tutorials;