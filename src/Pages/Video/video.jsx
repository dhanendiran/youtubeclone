import React from 'react';
import './video.css';
import PlayVideo from '../../Components/playvideo/playvideo.jsx';
import Recommended from '../../Components/recommended/recommended.jsx';
import { useParams } from 'react-router-dom';

const Video = () => {
  const { videoId, categoryId } = useParams();
  return (
    <div className="play-container">
    <PlayVideo videoId={videoId} />
    <Recommended videoId={videoId}  categoryId={categoryId}/>
 </div>
  ) 
}
export default Video;