import React, { useContext } from 'react';
import { HeartHandshake } from 'lucide-react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';


const FoodDetails = () => {
    const {
        foodName,
        _id,
        foodImage,
        foodQuantity,
        pickupLocation,
        expiredDate,
        notes,
        foodStatus,
        donorName,
        donorImage,
        donorEmail
    } = useLoaderData();
    const {user} =useContext(AuthContext)

    const handleRequestClick = () => {
         axios.patch(`https://food-shearing-server.vercel.app/requested/${_id}`,{}, {
            headers: {
                Authorization: `Bearer ${user.accessToken}`,
            },
        })
            .then(res => console.log(res.data))
            .catch(err => console.log(err));
    };


        console.log("Request button clicked. Opening modal...");
        alert("Request button clicked! Implement the modal here.");

    return (
        <div className="bg-gray-50 py-10">
            <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
                <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">{foodName}</h2>
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="w-full md:w-1/2">
                       <img src={foodImage} alt={foodName} className="w-full h-96 object-cover rounded-lg" />
                    </div>

                    <div className="flex-1 flex flex-col">
                        <div className="space-y-3 flex-grow">
                            <p><span className="font-bold text-gray-700">Quantity:</span> Serves {foodQuantity}</p>
                            <p><span className="font-bold text-gray-700">Pickup Location:</span> {pickupLocation}</p>
                            <p><span className="font-bold text-gray-700">Expires:</span> {new Date(expiredDate).toLocaleString()}</p>
                            <p><span className="font-bold text-gray-700">Notes:</span> {notes || 'No additional notes.'}</p>
                            <p className="font-bold text-gray-700">Status: <span className='text-green-600 font-semibold'>{foodStatus}</span></p>

                            <div className="border-t pt-4 mt-4">
                                <p className="font-bold text-gray-700 mb-2">Donated By:</p>
                                <div className="flex items-center gap-4">
                                    <img src={donorImage} alt="donor" className="w-14 h-14 rounded-full border-2 border-teal-500" />
                                    <div>
                                        <p className="font-semibold text-gray-900">{donorName}</p>
                                        <p className="text-sm text-gray-500">{donorEmail}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6">
                             <button
                                onClick={handleRequestClick}
                                className="w-full flex items-center justify-center gap-3 bg-teal-600 text-white font-bold py-3 rounded-lg hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-transform transform hover:scale-105 duration-300 text-lg"
                            >
                                <HeartHandshake size={24} />
                                Request This Food
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FoodDetails;