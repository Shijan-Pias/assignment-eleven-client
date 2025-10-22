import React, { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router'; // ✅ fixed import
import { AuthContext } from '../../context/AuthContext';

const Navbar = () => {
    const { user, logOut } = useContext(AuthContext);
    const [showLogout, setShowLogout] = useState(false);

    const handleSignOut = () => {
        logOut()
            .then(() => console.log("User logged out"))
            .catch(error => console.error(error));
    };

    const links = (
        <>
            <li><NavLink to='/' className="hover:text-secondary">Home</NavLink></li>
            <li><NavLink to='/available-food' className="hover:text-secondary">Available Food</NavLink></li>
            {user && (
                <>
                    <li><NavLink to='/addFood' className="hover:text-secondary">Add Food</NavLink></li>
                    <li><NavLink to='/my-foods' className="hover:text-secondary">My Foods</NavLink></li>
                    <li><NavLink to='/my-requests' className="hover:text-secondary">My Requested Food</NavLink></li>
                </>
            )}
           
        </>
    );

    return (
        <>
            {/* ✅ Navbar (Fixed at Top) */}
            <div className="w-full bg-primary text-white fixed top-0 left-0 z-50 shadow-md">
                <div className="navbar container mx-auto px-4 lg:px-8 h-16">
                    {/* Left Section */}
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-white">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h8m-8 6h16"
                                    />
                                </svg>
                            </div>
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content bg-base-100 text-black rounded-box z-10 mt-3 w-52 p-2 shadow"
                            >
                                {links}
                            </ul>
                        </div>
                        <Link to="/" className="btn btn-ghost normal-case text-xl text-white font-bold">
                            Food Sharing
                        </Link>
                    </div>

                    {/* Center Section */}
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1 space-x-2">
                            {links}
                        </ul>
                    </div>

                    {/* Right Section */}
                    <div className="navbar-end gap-2">
                        {user ? (
                            <div className="relative">
                                <img
                                    onClick={() => setShowLogout(!showLogout)}
                                    src={user.photoURL || "https://i.pravatar.cc/150?u=default"}
                                    alt="profile"
                                    className="w-10 h-10 rounded-full cursor-pointer border-2 border-white"
                                />
                                {showLogout && (
                                    <div className="absolute right-0 mt-2 bg-white text-black rounded shadow-lg">
                                        <button
                                            onClick={handleSignOut}
                                            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                        >
                                            Log Out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <Link to='/login' className='btn btn-sm btn-outline text-white border-white hover:bg-white hover:text-primary'>Login</Link>
                                <Link to='/signup' className='btn btn-sm btn-secondary text-white'>Signup</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* ✅ Spacer div to prevent overlap */}
            <div className="h-16"></div>
        </>
    );
};

export default Navbar;
