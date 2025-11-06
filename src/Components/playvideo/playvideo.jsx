import React, { useEffect, useState } from "react";
import './playvideo.css';
import video1 from '../../assets/video.mp4';
import like from '../../assets/like.png';
import dislike from '../../assets/dislike.png';
import share from '../../assets/share.png';
import save from '../../assets/save.png';
import jack from '../../assets/jack.png';
import userprofile from '../../assets/user_profile.jpg';
import { apiKey, value_converter } from "../../data";
import { data, useParams } from "react-router-dom";
import { formatTimeAgo } from '../../utils/timeAgo';
const PlayVideo = () => {
    const {videoId}=useParams()
    const[apiData,setApiData]=useState(null)
    const[channelData,setChannelData]=useState(null)
    const[commentData,setCommentData]=useState([])
     
    const fetchVideoData=async()=>{
        const videodetail_url=`https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${apiKey} `
        await fetch(videodetail_url).then(res=>res.json())
        .then(data=>setApiData(data.items[0]))
    }
    
    const fetchotherdata=async()=>{
        const channeldata_url=`https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData.snippet.channelId}&key=${apiKey} `
        await fetch(channeldata_url).then(res=>res.json())
        .then(data=>setChannelData(data.items[0]))

        const comment_url=`https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=50&videoId=${videoId}&key=${apiKey} `
        await fetch(comment_url).then(res=>res.json()).then(data=>setCommentData(data.items))
    }
    console.log(data)

    useEffect(()=>{
       fetchVideoData()

    },[videoId])
    useEffect(()=>{
   fetchotherdata()
    },[apiData])
  return (
    <div className="play-video">
        <iframe 
            width="100%" 
            height="500" 
            src={`https://www.youtube.com/embed/${videoId}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="video-player">
        </iframe>
        <h3>{apiData?apiData.snippet.title:"Title here"}</h3>
        <div className="play-video-info">
            <p> {apiData?value_converter(apiData.statistics.viewCount):"16k"} views  • {apiData?formatTimeAgo(apiData.snippet.publishedAt):""}</p>
            <div>
                <span>
                    <img src={like} alt="" />{apiData?value_converter(apiData.statistics.likeCount):"2k"}
                </span>
                  <span>
                    <img src={dislike} alt="" />12
                </span>  <span>
                    <img src={share} alt="" />Share
                </span> 
                 <span>
                    <img src={save} alt="" />Save
                </span></div>
                
                </div>
                <hr />
                <div className="publisher">
                    <img src={channelData?channelData.snippet.thumbnails.default.url:""} alt="" />
                    <div className="channel-desc">
                        <h4>{apiData?apiData.snippet.channelTitle:""}</h4>
                        <span>{channelData?value_converter(channelData.statistics.subscriberCount):"1M"} subscribers</span>
                    </div>
                    <button>Subscribe</button>
                </div>
                <div className="vid-description">
                  <p>{apiData?apiData.snippet.description.slice(0,250):"Description Here"}</p>
                    <hr />
                    <h4> {apiData?value_converter(apiData.statistics.commentCount):"102"} Comments</h4>
                    {commentData&&commentData.map((item,index)=>{
                        return (
                            <div key={index} className="comment">
                        <img src={item?item.snippet.topLevelComment.snippet.authorProfileImageUrl:{userprofile}} alt="user" />
                        <div>
                            <h3>{item.snippet.topLevelComment.snippet.authorDisplayName}
                            <span>1 day ago</span></h3>
                            <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>
                        <div className="comment-action">
                            <img src={like} alt="" />
                            <span>{value_converter(item.snippet.topLevelComment.snippet.likeCount)}</span>

                            <img src={dislike} alt="" />
                            <span></span>
                        </div>
                        </div>
                        </div>
                        )
                    })}
                   
                    
                        
                    </div>
                </div>
           
     
    
  );
}
export default PlayVideo;