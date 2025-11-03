// utility to populate firestore with sample tutorial data for development
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

// seeds the database with sample tutorial content
export const seedTutorials = async () => {
  console.log('Starting to seed tutorials...');
  // sample tutorial data covering different programming topics
  const sampleTutorials = [
    {
      title: 'Complete React Hooks Guide',
      description: 'Master React Hooks with practical examples and real-world projects. Learn useState, useEffect, useContext, and custom hooks.',
      category: 'React',
      tags: ['react', 'hooks', 'javascript', 'frontend'],
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      thumbnailUrl: 'https://via.placeholder.com/400x225/3b82f6/ffffff?text=React+Hooks',
      authorId: 'sample-mentor-1',
      authorName: 'John Doe',
      views: 1250,
      ratings: [],
      averageRating: 4.8,
      duration: '2:30',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      updatedAt: new Date(Date.now() - 86400000).toISOString()
    },
    {
      title: 'Node.js Authentication System',
      description: 'Build secure authentication with JWT, bcrypt, and best practices. Includes password reset and email verification.',
      category: 'Node.js',
      tags: ['nodejs', 'authentication', 'jwt', 'security'],
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
      thumbnailUrl: 'https://via.placeholder.com/400x225/10b981/ffffff?text=Node.js+Auth',
      authorId: 'sample-mentor-2',
      authorName: 'Jane Smith',
      views: 890,
      ratings: [],
      averageRating: 4.6,
      duration: '1:45',
      createdAt: new Date(Date.now() - 172800000).toISOString(),
      updatedAt: new Date(Date.now() - 172800000).toISOString()
    },
    {
      title: 'Firebase Firestore Deep Dive',
      description: 'Learn advanced Firestore queries, security rules, and optimization techniques for scalable applications.',
      category: 'Firebase',
      tags: ['firebase', 'firestore', 'database', 'nosql'],
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4',
      thumbnailUrl: 'https://via.placeholder.com/400x225/f59e0b/ffffff?text=Firebase+Deep+Dive',
      authorId: 'sample-mentor-3',
      authorName: 'Mike Johnson',
      views: 2100,
      ratings: [],
      averageRating: 4.9,
      duration: '3:15',
      createdAt: new Date(Date.now() - 259200000).toISOString(),
      updatedAt: new Date(Date.now() - 259200000).toISOString()
    },
    {
      title: 'Modern CSS Grid & Flexbox',
      description: 'Create responsive layouts with CSS Grid and Flexbox. Learn modern layout techniques and best practices.',
      category: 'CSS',
      tags: ['css', 'grid', 'flexbox', 'responsive'],
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      thumbnailUrl: 'https://via.placeholder.com/400x225/8b5cf6/ffffff?text=CSS+Grid+Flexbox',
      authorId: 'sample-mentor-4',
      authorName: 'Sarah Wilson',
      views: 1580,
      ratings: [],
      averageRating: 4.7,
      duration: '2:00',
      createdAt: new Date(Date.now() - 345600000).toISOString(),
      updatedAt: new Date(Date.now() - 345600000).toISOString()
    }
  ];

  // add each tutorial to firestore videos collection
  try {
    console.log('Adding', sampleTutorials.length, 'tutorials to Firestore...');
    for (const tutorial of sampleTutorials) {
      const docRef = await addDoc(collection(db, 'videos'), tutorial);
      console.log('Added tutorial:', tutorial.title, 'with ID:', docRef.id);
    }
    console.log('Sample tutorials added successfully!');
  } catch (error) {
    console.error('Error adding sample tutorials:', error);
    throw error;
  }
};