import React, { useState } from 'react';
import './Home.css';
import Sidebar from '../../Components/Sidebar/Sidebar.jsx';
import Feed from '../../Components/feed/feed.jsx';
const Home=({sidebar})=>{
    const[category,setCategory]=useState(0);
    return (
        <>
        <div className='feedgrid'>
             <Sidebar sidebar={sidebar} category={category} setCategory={setCategory}/>
       
       <div className={`container ${sidebar?"":"large-container"}`}>
        <Feed category={category}/>
       </div>
        </div>
      
         
        </>
    )
}
export default Home;
