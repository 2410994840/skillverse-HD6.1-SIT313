import React, { useState } from 'react';
import { Video as CloudinaryVideo } from 'cloudinary-react';
import { Play, Pause, Volume2, VolumeX, Maximize, Video } from 'lucide-react';

const VideoPlayer = ({ publicId, title, className = "" }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const cloudName = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME;

  if (!publicId || !cloudName) {
    return (
      <div className="bg-gray-100 rounded-lg p-8 text-center">
        <Video className="h-12 w-12 text-gray-400 mx-auto mb-2" />
        <p className="text-gray-500">Video not available</p>
      </div>
    );
  }

  return (
    <div className={`relative group ${className}`}>
      <CloudinaryVideo
        cloudName={cloudName}
        publicId={publicId}
        width="100%"
        height="auto"
        controls
        className="w-full rounded-lg shadow-lg"
        transformation={{
          quality: 'auto',
          fetch_format: 'auto'
        }}
      />
      
      {title && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 rounded-b-lg">
          <h3 className="text-white font-medium">{title}</h3>
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;