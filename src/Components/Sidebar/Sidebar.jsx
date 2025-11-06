import React from 'react';
import Home from '../../pages/Home/Home.jsx';
import home from '../../assets/home.png'
import game_icon from '../../assets/game_icon.png'
import automobile_icon from '../../assets/automobiles.png'
import music_icon from '../../assets/music.png'
import entertainment_icon from '../../assets/entertainment.png'
import sports_icon from '../../assets/sports.png'
import tech from '../../assets/tech.png'
import blogs from '../../assets/blogs.png'
import news from '../../assets/news.png'
import jack from '../../assets/jack.png'
import simon from '../../assets/simon.png'
import tom from '../../assets/tom.png'
import megan from '../../assets/megan.png'
import cameron from '../../assets/cameron.png'

import './sideBar.css';
const Sidebar=({sidebar, category, setCategory})=>{
    return (
        <div className={`sidebar ${sidebar?"":"small-sidebar"}`}>
            <div className="shortcut-links" >
                <div className={`sidelinks ${category===0?"active":""}`} onClick={()=>setCategory(0)}>
                    <img src={home} alt="" /><p>Home</p>
                </div>
                <div className={`sidelinks ${category===20?"active":""}`} onClick={()=>setCategory(20)}>
                    <img src={game_icon} alt="" /><p>Gaming</p>
                </div>
                <div className={`sidelinks ${category===2?"active":""}`} onClick={()=>setCategory(2)}>
                    <img src={automobile_icon} alt="" /><p>AutoMobile</p>
                </div>
                <div className={`sidelinks ${category===17?"active":""}`} onClick={()=>setCategory(17)}>
                    <img src={sports_icon} alt="" /><p>Sports</p>
                </div>
                <div className={`sidelinks ${category===24?"active":""}`} onClick={()=>setCategory(24)}>
                    <img src={entertainment_icon} alt="" /><p>Entertainment</p>
                </div>
                <div className={`sidelinks ${category===28?"active":""}`} onClick={()=>setCategory(28)}>
                    <img src={tech} alt="" /><p>Technology</p>
                </div>
                <div className={`sidelinks ${category===10?"active":""}`} onClick={()=>setCategory(10)}>
                    <img src={music_icon} alt="" /><p>Music</p>
                </div>
                <div className={`sidelinks ${category===22?"active":""}`} onClick={()=>setCategory(22)}>
                    <img src={blogs} alt="" /><p>Blogs</p>
                </div>
                <div className={`sidelinks ${category===25?"active":""}`} onClick={()=>setCategory(25)}>
                    <img src={news} alt="" /><p>News</p>
                </div>
               
            </div>
             <hr />
            
            <div className="subscribed-list">
               
                <h3>Subscribed</h3>
                <div className="sidelinks">
                    <img src={jack} alt="" /><p>Pewdiepie</p>
                 </div>
                  <div className="sidelinks">
                    <img src={simon} alt="" /><p>MrBeast</p>
                   </div>
                  <div className="sidelinks">
                    <img src={tom} alt="" /><p>justin  bieber</p>
                  </div>
                  <div className="sidelinks">
                    <img src={megan} alt="" /><p>Minutes-Mistry</p>
                  </div>
                  <div className="sidelinks">
                    <img src={cameron} alt="" /><p>T-series</p>
                   </div>
                


            </div>

        </div>
    )
}
export default Sidebar;