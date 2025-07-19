import React, { useState, useContext } from 'react';

import axios from 'axios';
import Swal from 'sweetalert2';
import { AuthContext } from '../context/AuthContext';

const AddFood = () => {
    const { user } = useContext(AuthContext);

    const [formData, setFormData] = useState({
        foodName: '',
        foodImage: '',
        quantity: '',
        pickupLocation: '',
        expiredDateTime: '',
        notes: '',
        
        donorName: user?.displayName || '',
        donorEmail: user?.email || '',
        status: 'available',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAddFood = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('https://food-shearing-server.vercel.app/add-food', formData);
            console.log(res.data);
            if (res.data.insertedId) {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "This food has been saved and published",
                    showConfirmButton: false,
                    timer: 1500
                });
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="hero bg-base-200 min-h-screen text-black">
            <div className="hero-content flex-col lg:flex-row-reverse">

                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body text-black">
                        <h1 className="text-3xl font-bold">Add New Food</h1>
                        <form onSubmit={handleAddFood} className="space-y-2">

                            <label className="label text-black">Food Name</label>
                            <input type="text" name="foodName" value={formData.foodName} onChange={handleChange} className="input input-bordered w-full text-black" />

                            <label className="label text-black">Food Image URL</label>
                            <input type="text" name="foodImage" value={formData.foodImage} onChange={handleChange} className="input input-bordered w-full text-black" />

                            <label className="label text-black">Quantity</label>
                            <input type="text" name="quantity" value={formData.quantity} onChange={handleChange} className="input input-bordered w-full text-black" />

                            <label className="label text-black">Pickup Location</label>
                            <input type="text" name="pickupLocation" value={formData.pickupLocation} onChange={handleChange} className="input input-bordered w-full text-black" />

                            <label className="label text-black">Expired Date & Time</label>
                            <input type="datetime-local" name="expiredDateTime" value={formData.expiredDateTime} onChange={handleChange} className="input input-bordered w-full text-black" />

                            <label className="label text-black">Additional Notes</label>
                            <textarea name="notes" value={formData.notes} onChange={handleChange} className="textarea textarea-bordered w-full text-black"></textarea>

                            <div className="mt-4 border rounded p-3 text-black space-y-2">
                                <h2 className="font-semibold mb-2">Donor Info</h2>
                                <input type="text" name="donorName" value={formData.donorName} onChange={handleChange} className="input input-bordered w-full text-black" />
                                <input type="email" name="donorEmail" value={formData.donorEmail} onChange={handleChange} className="input input-bordered w-full text-black" />
                            </div>

                            <input type="text" name="status" value="available" disabled className="input input-bordered bg-base-200 w-full text-black font-bold" />

                            <button className="btn btn-primary w-full mt-4 ">Add Food</button>

                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AddFood;
