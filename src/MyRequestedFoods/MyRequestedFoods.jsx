import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const MyFoodRequests = () => {
    const { user } = useContext(AuthContext);
    const [requestedFoods, setRequestedFoods] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user && user.email) {
            setLoading(true);
            axios.get(`https://food-shearing-server.vercel.app/my-requests?email=${user.email}`, {
                headers: {
                    Authorization: `Bearer ${user.accessToken}`,
                },
            })
            .then(res => {
                setRequestedFoods(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching requested foods:", err);
                setLoading(false);
            });
        }
    }, [user]);

    if (loading) {
        return <div className="text-center p-10">Loading your requests...</div>;
    }

    return (
        <div className="container mx-auto p-4 sm:p-6 bg-gray-50 min-h-screen">
            <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">My Food Requests</h1>

            {requestedFoods.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {requestedFoods.map(food => (
                        <div key={food._id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
                            <div className="p-5">
                                <h3 className="text-xl font-bold text-teal-700 mb-3">{food.foodName}</h3>
                                <p className="text-sm font-semibold text-gray-500 mb-4">Status: <span className='text-green-600'>{food.foodStatus}</span></p>

                                <div className="space-y-2 text-gray-600">
                                    <p>Donated by: <span className="font-semibold">{food.donorName}</span></p>
                                    <p>Pickup At: <span className="font-semibold">{food.pickupLocation}</span></p>
                                    <p>My Email: <span className="font-semibold">{user.email}</span></p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center p-10 bg-white rounded-lg shadow">
                    <h2 className="text-xl font-semibold text-gray-700">No Food Requested Yet</h2>
                    <p className="text-gray-500 mt-2">You can request food from the "Available Foods" page.</p>
                </div>
            )}
        </div>
    );
};

export default MyFoodRequests;