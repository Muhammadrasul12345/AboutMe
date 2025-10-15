import React from 'react';
import "../index.css"
import { NavLink } from 'react-router';

const Header = () => {
    return (
        <div className="con ">
       <div className='flex justify-between items-center w-[100%] pt-[20px]'>
            <div className="right">
            <h1 className='mb-[20px]'>Muhammadrasul</h1>
            </div>
            <div className="nav flex justify-between items-center w-[20%] ">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            </div>
        </div>
        </div>
       
    );
}

export default Header;
