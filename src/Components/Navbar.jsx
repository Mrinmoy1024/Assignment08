import React from 'react';
import logo from "../assets/logo.png"
import git from "../assets/git.png"
import { Link, NavLink } from 'react-router';
const Navbar = () => {
    return (
    <div className="navbar bg-base-100 shadow-sm  flex  ">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className=" menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><NavLink to="/">Home</NavLink></li>
      <li><NavLink to="/all-apps">Apps</NavLink></li>
      <li><NavLink to="/installation" > Installation</NavLink></li>
      </ul>
    </div>
    <NavLink to="/"><div className='flex'>
        <img className='w-12' src={logo}></img>
        <span className="btn btn-ghost text-xl bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">HERO.IO</span></div></NavLink>

    
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 ">
      <li className='btn btn-link'><NavLink to="/">Home</NavLink></li>
      <li className='btn btn-link'><NavLink to="/all-apps">Apps</NavLink></li>
      <li className='btn btn-link'><NavLink to="/installation" >Installation</NavLink></li>
    </ul>
  </div>
  <div className="navbar-end">

    <a href='https://github.com/mrinmoy1024' target='_blank' className="btn btn-wide px-6 py-3 bg-gradient-to-r from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white font-semibold rounded-lg transition-all duration-300"><img className='w-6 'src={git}/>Contribute</a>  </div>
</div>
    );
};

export default Navbar;