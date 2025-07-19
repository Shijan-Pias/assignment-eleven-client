import React, { use, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../../context/AuthContext';

const Navbar = () => {
    const { user, logOut } = use(AuthContext)
    const [showLogout, setShowLogout] = useState(false);
    const handleSignOut = () => {
        logOut()
            .then(result => {
                console.log(result)
            })
            .catch(error => {
                console.log(error);
            })
    }
    const links = <>
        <li><NavLink to='/'>Home</NavLink></li>
        <li><NavLink to='/available-food'>Available Food</NavLink></li>
        {
            user &&
            <>
                <li><NavLink to='/addFood'>Add Food</NavLink></li>
                <li><NavLink to='/my-foods'>My Foods</NavLink></li>
                <li><NavLink to='/my-requests'>My Requested Food</NavLink></li>
            </>
        }

    </>
    return (
        <div className="navbar bg-base-100 shadow-sm ">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <a className="btn btn-ghost text-xl">Food Shearing</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}

                </ul>
            </div>
            <div className="navbar-end gap-2">

                {
                    user ? (
                        <>
                            <img
                                onClick={() => setShowLogout(!showLogout)}
                                src={user.photoURL || "https://i.pravatar.cc/150?u=default"}
                                alt="profile"
                                className="w-10 h-10 rounded-full cursor-pointer border-2 border-gray-300"
                            />
                            {showLogout && (
                                <button onClick={handleSignOut} className='btn btn-primary'>Log Out</button>
                            )}
                        </>
                    ) :
                        <>
                            <button className='btn btn-accent'><Link to='/login'>Login</Link></button>
                            <button className='btn btn-primary'><Link to='/signup'>Signup</Link></button>
                        </>
                }


            </div>
        </div>
    );
};

export default Navbar;