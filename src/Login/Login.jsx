import React, { use, useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { FaGoogle } from "react-icons/fa";
import { AuthContext } from '../context/AuthContext';
import SocialSign from '../page/shared/SocialSign';

//toast notification 
const Toast = ({ message, type, show, onDismiss }) => {
    if (!show) return null;
    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
    return (
        <div className={`fixed bottom-5 right-5 text-white py-3 px-6 rounded-lg shadow-lg animate-bounce ${bgColor}`}>
            {message}
            <button onClick={onDismiss} className="ml-4 font-bold">X</button>
        </div>
    );
};


const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [notification, setNotification] = useState({ show: false, message: '', type: '' });
    const {submitUser} =use(AuthContext)

    const handleSubmit = (e) => {
        e.preventDefault();
        setNotification({ show: false, message: '', type: '' });
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
       
        console.log( email, password);

        //firebase implement
        submitUser(email,password)
        .then(res=>{
            console.log(res.user)
        })
        .catch(error=>{
            console.log(error)
        })

    };




    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center font-sans">
            <div className="w-full max-w-md mx-auto p-8 bg-white rounded-2xl shadow-xl space-y-6">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-800">Welcome Back!</h1>
                    <p className="text-gray-500 mt-2">Log in to continue sharing.</p>
                </div>

            
                <form onSubmit={handleSubmit} className="space-y-4">

                    
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-200"
                            required
                        />
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type={passwordVisible ? 'text' : 'password'}
                            name="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-10 pr-10 text-black py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-200"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setPasswordVisible(!passwordVisible)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                            {passwordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-teal-500 text-white font-bold py-3 rounded-lg hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-transform transform hover:scale-105 duration-300"
                    >
                        Log In
                    </button>
                </form>

                
                <SocialSign></SocialSign>
                <p className="text-center text-gray-600 text-sm">
                    Don't have an account?{' '}
                    <a href="/signup" className="font-semibold text-teal-500 hover:text-teal-700">
                        Sign up now
                    </a>
                </p>
            </div>

            <Toast
                message={notification.message}
                type={notification.type}
                show={notification.show}

            />
        </div>
    );
};

export default Login;
