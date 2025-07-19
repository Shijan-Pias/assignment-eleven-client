import React, { useContext, useEffect, useState } from 'react';

import axios from 'axios';
import UpdateFoodModal from '../../UpdateModal/UpdateModal';
import { AuthContext } from '../../context/AuthContext';


const MyFoods = () => {
    const { user } = useContext(AuthContext);
    const [foods, setFoods] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedFood, setSelectedFood] = useState(null);
    const fetchUserFoods = () => {
        if (!user) return;
        
        axios.get(`https://food-shearing-server.vercel.app/my-foods?email=${user.email}`, {
            headers: {
                Authorization: `Bearer ${user.accessToken}`,
            },
        })
        .then(res => setFoods(res.data))
        .catch(err => console.error("Error fetching food data:", err));
    };

    useEffect(() => {
        fetchUserFoods();
    }, [ user ]);

    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this food item?");

        if (confirmDelete) {
            axios.delete(`https://food-shearing-server.vercel.app/foods/${id}`, {
                headers: {
                    Authorization: `Bearer ${user.accessToken}`,
                },
            })
            .then(res => {
                if (res.data.deletedCount > 0) {
                    alert("Food item deleted successfully!");
                    setFoods(prevFoods => prevFoods.filter(food => food._id !== id));
                }
            })
            .catch(err => {
                console.log(err);
            });
        }
    };
    const openUpdateModal = (food) => {
        setSelectedFood(food);
        setIsModalOpen(true);
    };

    const closeUpdateModal = () => {
        setSelectedFood(null);
        setIsModalOpen(false);
    };
    
    const handleUpdateSuccess = () => {
        fetchUserFoods(); 
        closeUpdateModal();
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 bg-gray-50 min-h-screen">
            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center text-gray-800">Manage My Added Foods</h1>
            
            {foods.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {foods.map(food => (
                        <div key={food._id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
                            
                            <div className="p-5 flex-grow">
                                <div className="flex justify-between items-start mb-3">
                                    <h2 className="text-xl font-bold text-gray-800">{food.foodName}</h2>
                                    <span className={`px-3 py-1 text-xs font-semibold leading-tight rounded-full ${
                                        food.foodStatus === 'available' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {food.foodStatus}
                                    </span>
                                </div>
                                <p className="text-gray-600">Quantity: <span className="font-medium">{food.quantity}</span></p>
                            </div>

                            <div className="p-4 bg-gray-50 border-t border-gray-200 flex gap-3">
                                <button 
                                    onClick={() => openUpdateModal(food)}
                                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition-colors"
                                >
                                    Update
                                </button>
                                <button 
                                    onClick={() => handleDelete(food._id)}
                                    className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-md transition-colors"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center p-10 bg-white rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold text-gray-700">You haven't added any food yet.</h2>
                    <p className="text-gray-500 mt-2">Click "Add Food" to share a meal!</p>
                </div>
            )}

            {selectedFood && (
                <UpdateFoodModal 
                    isOpen={isModalOpen}
                    onClose={closeUpdateModal}
                    food={selectedFood}
                    onUpdate={handleUpdateSuccess}
                />
            )}
        </div>
    );
};

export default MyFoods;