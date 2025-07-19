import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';


const UpdateFoodModal = ({ isOpen, onClose, food, onUpdate }) => {
    const { user } = useContext(AuthContext);
    const [formData, setFormData] = useState({ ...food });

    useEffect(() => {
        setFormData({ ...food });
    }, [food]);

    if (!isOpen) {
        return null;
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { _id, ...updateData } = formData;

        axios.put(`https://food-shearing-server.vercel.app/foods/${_id}`, updateData, {
            headers: {
                Authorization: `Bearer ${user.accessToken}`,
            },
        })
        .then(res => {
            alert("Food updated successfully!");
            onUpdate();
        })
        .catch(err => {
            console.log(err);
        });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
                <h2 className="text-2xl font-bold mb-4">Update Food Information</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="foodName">
                            Food Name
                        </label>
                        <input
                            type="text"
                            name="foodName"
                            value={formData.foodName || ''}
                            onChange={handleChange}
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                        />
                    </div>
                    {/* --- CORRECTED CODE --- */}
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="quantity">
                            Quantity
                        </label>
                        <input
                            type="number"
                            name="quantity" // Correct: matches backend
                            value={formData.quantity || ''} // Correct: matches parent and state
                            onChange={handleChange}
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                        />
                    </div>
                    {/* --- END OF CORRECTION --- */}

                    <div className="flex items-center justify-end gap-4 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateFoodModal;