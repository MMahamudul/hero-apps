import React from 'react';
import { Links, NavLink } from 'react-router';
import { Link } from 'react-router';
import { FaGithub } from "react-icons/fa";
import logo from '../../assets/logo.png';


const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/apps">Apps</NavLink></li>
        <li><NavLink to="/installation">Installation</NavLink></li>
        
      </ul>
    </div>
    <div className='flex items-center gap-2'>
      
        <img className="w-[40px] h-[40px]" src={logo} alt="" />
      
        <Link to='/' className="text-2xl bg-gradient-to-r from-[#6f42c1] to-[#8a63d2] bg-clip-text text-transparent font-bold">HERO.IO</Link>    
    </div>
    
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/apps">Apps</NavLink></li>
        <li><NavLink to="/installation">Installation</NavLink></li>
    </ul>
  </div>
  <div className="navbar-end">
    <NavLink to='https://github.com/MMahamudul?tab=repositories' className="btn bg-gradient-to-r from-[#6f42c1] to-[#8a63d2] text-white font-semibold px-5 py-2 rounded-lg hover:opacity-90"><FaGithub /> Contribute</NavLink>
  </div>
</div>
        </div>
    );
};

export default Navbar;