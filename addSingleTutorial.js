// utility function to add a single tutorial to firestore database
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

// adds a single react hooks tutorial to the database
export const addSingleTutorial = async () => {
  // tutorial object with all required fields
  const tutorial = {
    title: 'React Hooks Complete Guide',
    description: 'Learn React Hooks from basics to advanced concepts with practical examples',
    category: 'React',
    tags: ['react', 'hooks', 'javascript'],

    videoUrl: 'https://res.cloudinary.com/du6t1umej/video/upload/v1761898553/sample-video.mp4',
    thumbnailUrl: 'https://via.placeholder.com/400x225/3b82f6/ffffff?text=React+Hooks',
    authorId: 'mentor-001',
    authorName: 'John Doe',
    views: 0,
    ratings: [],
    averageRating: 0,
    duration: '25:30',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  // attempt to save tutorial to firestore
  try {
    const docRef = await addDoc(collection(db, 'videos'), tutorial);
    console.log('Tutorial added with ID:', docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding tutorial:', error);
    return { success: false, error };
  }
};