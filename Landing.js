// public landing page showcasing platform features and call-to-action
import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Users, MessageCircle, Shield, Star, BookOpen } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* navigation header with branding */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-primary-600">Skillverse</h1>
              <span className="ml-2 text-sm text-gray-600">Secure Learning Platform</span>
            </div>
          </div>
        </div>
      </header>

      {/* main hero section with value proposition and cta buttons */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Master Skills with
            <span className="text-primary-600"> AI-Enhanced Learning</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Join Skillverse, the secure learning platform where students connect with expert mentors, 
            access quality tutorials, and get personalized AI assistance for accelerated growth.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/register" className="btn-primary text-lg px-8 py-4">
              Start Learning 
            </Link>
            <Link to="/login" className="btn-secondary text-lg px-8 py-4">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* platform features showcase with icons and descriptions */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose Skillverse?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="w-8 h-8 text-primary-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Video Tutorials</h4>
              <p className="text-gray-600">Access high-quality video content from industry experts with interactive features.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">AI Mentor Assistant</h4>
              <p className="text-gray-600">Get instant help from our AI-powered mentor available 24/7 for your questions.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-yellow-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Secure & Private</h4>
              <p className="text-gray-600">Advanced security with 2FA authentication and encrypted data protection.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Expert Mentors</h4>
              <p className="text-gray-600">Learn from verified industry professionals and experienced educators.</p>
            </div>
            

          </div>
        </div>
      </section>

      {/* final call-to-action section encouraging registration */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Learning?
          </h3>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of learners already advancing their careers with Skillverse
          </p>
          <Link to="/register" className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
            Start Your Journey Today
          </Link>
        </div>
      </section>

      {/* page footer with branding and project info */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <h4 className="text-2xl font-bold text-primary-400">Skillverse</h4>
          </div>
          <p className="text-gray-400">
            Secure Learning and Mentorship Platform - SIT313 Full Stack Development
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;