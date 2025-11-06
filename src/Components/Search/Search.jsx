import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import './Search.css';
import { BASE_URL } from '../../utils/constants';

const Search = () => {
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const { searchQuery } = useParams();
    const navigate = useNavigate();
    
    const fetchSearchResults = async (query) => {
        try {
            setLoading(true);
            const response = await fetch(`${BASE_URL}/search?q=${query}&type=video`);
            const data = await response.json();
            setSearchResults(data.items);
        } catch (error) {
            console.error('Error fetching search results:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (searchQuery) {
            fetchSearchResults(searchQuery);
        }
    }, [searchQuery]);

    if (loading) return <div className="loading">Loading...</div>;

    return (
        <div className="search-results">
            <h2>Search Results for "{searchQuery}"</h2>
            <div className="search-grid">
                {searchResults.map((video) => (
                    <Link 
                        to={`/video/${video.id.videoId}`} 
                        key={video.id.videoId} 
                        className="search-video-card"
                    >
                        <img 
                            src={video.snippet.thumbnails.medium.url} 
                            alt={video.snippet.title} 
                        />
                        <div className="video-info">
                            <h3>{video.snippet.title}</h3>
                            <p>{video.snippet.channelTitle}</p>
                            <p className="description">{video.snippet.description}</p>
                        </div>
                    </Link>
                ))}
            </div>
            {searchResults.length === 0 && !loading && (
                <div className="no-results">
                    No videos found for "{searchQuery}"
                </div>
            )}
        </div>
    );
};

export default Search;