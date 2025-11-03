import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

// Add tutorials using existing Cloudinary videos
export const addCloudinaryTutorials = async () => {
  const cloudinaryTutorials = [
    {
      title: 'React Fundamentals',
      description: 'Learn React basics with hands-on examples',
      category: 'React',
      tags: ['react', 'javascript', 'frontend'],
      videoUrl: 'https://res.cloudinary.com/du6t1umej/raw/upload/v1761898553/RGKi6LSPDLU_rr2iz0',
      thumbnailUrl: 'https://res.cloudinary.com/du6t1umej/image/upload/v1234567890/react-thumbnail.jpg',
      authorId: 'cloudinary-mentor',
      authorName: 'Cloudinary Mentor',
      views: 0,
      ratings: [],
      averageRating: 0,
      duration: '15:30',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      title: 'Node.js Backend Development',
      description: 'Build scalable backend applications with Node.js',
      category: 'Node.js',
      tags: ['nodejs', 'backend', 'api'],
      videoUrl: 'https://res.cloudinary.com/du6t1umej/raw/upload/v1761898535/SqcY0GlETPk_gop72g',
      thumbnailUrl: 'https://res.cloudinary.com/du6t1umej/image/upload/v1234567890/nodejs-thumbnail.jpg',
      authorId: 'cloudinary-mentor',
      authorName: 'Cloudinary Mentor',
      views: 0,
      ratings: [],
      averageRating: 0,
      duration: '22:45',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  try {
    for (const tutorial of cloudinaryTutorials) {
      await addDoc(collection(db, 'videos'), tutorial);
    }
    console.log('Cloudinary tutorials added successfully!');
    return { success: true };
  } catch (error) {
    console.error('Error adding Cloudinary tutorials:', error);
    return { success: false, error };
  }
};