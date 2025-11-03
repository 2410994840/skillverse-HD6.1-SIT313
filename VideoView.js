import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc, updateDoc, increment, collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import VideoPlayer from '../components/VideoPlayer';
import { Star, Eye, Clock, User, ArrowLeft, MessageCircle } from 'lucide-react';

const VideoView = () => {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRating, setUserRating] = useState(0);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetchVideo();
    fetchComments();
  }, [id]);

  const fetchVideo = async () => {
    try {
      const videoDoc = await getDoc(doc(db, 'videos', id));
      if (videoDoc.exists()) {
        const videoData = { id: videoDoc.id, ...videoDoc.data() };
        setVideo(videoData);
        
        // Increment view count
        await updateDoc(doc(db, 'videos', id), {
          views: increment(1)
        });
      }
    } catch (error) {
      console.error('Error fetching video:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const q = query(
        collection(db, 'comments'),
        where('videoId', '==', id)
      );
      const querySnapshot = await getDocs(q);
      const commentsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setComments(commentsData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  const handleRating = async (rating) => {
    if (!currentUser) return;
    
    try {
      await addDoc(collection(db, 'ratings'), {
        videoId: id,
        userId: currentUser.uid,
        rating: rating,
        createdAt: new Date().toISOString()
      });
      
      setUserRating(rating);
      // Recalculate average rating
      fetchVideo();
    } catch (error) {
      console.error('Error submitting rating:', error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!currentUser || !comment.trim()) return;

    try {
      await addDoc(collection(db, 'comments'), {
        videoId: id,
        userId: currentUser.uid,
        userName: currentUser.displayName,
        comment: comment.trim(),
        createdAt: new Date().toISOString()
      });
      
      setComment('');
      fetchComments();
    } catch (error) {
      console.error('Error submitting comment:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Video not found</p>
        <Link to="/tutorials" className="text-primary-600 hover:text-primary-700 mt-4 inline-block">
          Back to Tutorials
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Back Button */}
      <Link 
        to="/tutorials" 
        className="inline-flex items-center text-primary-600 hover:text-primary-700"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Tutorials
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Video Player */}
        <div className="lg:col-span-2 space-y-4">
          <VideoPlayer 
            videoUrl={video.videoUrl} 
            title={video.title}
          />
          
          {/* Video Info */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{video.title}</h1>
            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
              <div className="flex items-center">
                <Eye className="w-4 h-4 mr-1" />
                {video.views} views
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                {video.duration}
              </div>
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                {video.averageRating || 0} ({video.ratings?.length || 0} ratings)
              </div>
            </div>
            
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center mr-3">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium">{video.authorName}</p>
                  <p className="text-sm text-gray-600">Mentor</p>
                </div>
              </div>
              
              <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">
                {video.category}
              </span>
            </div>
            
            <p className="text-gray-700 leading-relaxed">{video.description}</p>
            
            {/* Tags */}
            {video.tags && video.tags.length > 0 && (
              <div className="mt-4">
                <div className="flex flex-wrap gap-2">
                  {video.tags.map((tag, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Rating */}
          <div className="card">
            <h3 className="font-semibold mb-3">Rate this tutorial</h3>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRating(star)}
                  className={`w-8 h-8 ${
                    star <= userRating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                  } hover:text-yellow-400 transition-colors`}
                >
                  <Star className="w-full h-full" />
                </button>
              ))}
            </div>
          </div>

          {/* Comments */}
          <div className="card">
            <h3 className="font-semibold mb-4 flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              Comments ({comments.length})
            </h3>
            
            {/* Add Comment */}
            {currentUser && (
              <form onSubmit={handleComment} className="mb-4">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  rows={3}
                />
                <button
                  type="submit"
                  disabled={!comment.trim()}
                  className="mt-2 btn-primary text-sm disabled:opacity-50"
                >
                  Post Comment
                </button>
              </form>
            )}
            
            {/* Comments List */}
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {comments.map((comment) => (
                <div key={comment.id} className="border-b border-gray-100 pb-3 last:border-b-0">
                  <div className="flex items-center mb-2">
                    <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center mr-2">
                      <User className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-medium text-sm">{comment.userName}</span>
                    <span className="text-xs text-gray-500 ml-2">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{comment.comment}</p>
                </div>
              ))}
              
              {comments.length === 0 && (
                <p className="text-gray-500 text-sm text-center py-4">
                  No comments yet. Be the first to comment!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoView;