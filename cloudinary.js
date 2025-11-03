import { Cloudinary } from 'cloudinary-core';

// Initialize Cloudinary
const cloudinary = new Cloudinary({
  cloud_name: process.env.REACT_APP_CLOUDINARY_CLOUD_NAME,
  secure: true
});

// Video upload function
export const uploadVideo = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', 'skillverse_videos'); // You'll create this preset
  formData.append('resource_type', 'video');

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUDINARY_CLOUD_NAME}/video/upload`,
      {
        method: 'POST',
        body: formData
      }
    );

    const data = await response.json();
    return {
      success: true,
      url: data.secure_url,
      publicId: data.public_id,
      duration: data.duration,
      format: data.format
    };
  } catch (error) {
    console.error('Video upload error:', error);
    return { success: false, error: error.message };
  }
};

// Generate video URL with transformations
export const getVideoUrl = (publicId, options = {}) => {
  return cloudinary.video(publicId, {
    quality: 'auto',
    fetch_format: 'auto',
    ...options
  });
};

// Generate thumbnail from video
export const getVideoThumbnail = (publicId, options = {}) => {
  return cloudinary.url(publicId, {
    resource_type: 'video',
    format: 'jpg',
    transformation: {
      width: 300, 
      height: 200, 
      crop: 'fill',
      quality: 'auto',
      ...options
    }
  });
};

export default cloudinary;