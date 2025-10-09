import React from 'react';
import logo from "../assets/logo.png"
import fb from "../assets/fb.png"
import x from "../assets/x.png"
import int from "../assets/in.png"
import { NavLink } from 'react-router';
const Footer = () => {
    return (
        <div className='bg-purple-500 p-10 flex justify-between'>
            <NavLink to="/"><div className='flex items-center text-4xl font-bold '><img src={logo} className='w-12' />HERO.IO</div></NavLink>
            <div className='flex text-center mt-30'><p>Copyright © 2025 - All right reserved</p></div>
            <div className='text-center'>Social Links <ul className='flex'>
                <li><img src={fb} className='w-12' /></li>
                <li><img src={x} className='w-12' /></li>
                <li><img src={int} className='w-12' /></li>
                </ul></div>
        </div>
    );
};

export default Footer;