import React from 'react';
import './Navbar.css';
import {Link} from 'react-router-dom';
import menu_icon from '../../assets/menu.png';
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search.png'
import profile_icon from '../../assets/user_profile.jpg'
import upload_icon from '../../assets/upload.png'
import more from '../../assets/more.png'
import notification_icon from '../../assets/notification.png'

const Navbar=({setSidebar})=>{
    return (
       <nav className='flex-div'>
        <div className='Nav-left flex-div'>
          <img className='menu-icon' onClick={()=>setSidebar(prev=>prev===false?true:false)} src={menu_icon} alt="" />
          <Link to="/">  <img className='logo' src={logo} alt="" /></Link>

        </div>
        <div className='Nav-middle flex-div'>
            <div className='search-box flex-div'>
            <input className='search-bar' type="text" placeholder='Search'/>
            <img  src={search_icon} alt="" />
            </div>
        </div>
         <div className='Nav-right flex-div'>
            <img src={upload_icon} alt="" />
            <img src={more} alt="" />
            <img src={notification_icon} alt="" />
            <img src={profile_icon}  className="user-icon" alt="" />

         </div>

       </nav> 
      
    )
}
export default Navbar;