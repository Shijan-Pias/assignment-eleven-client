import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';

const AvailableFoods = () => {
    const [foods, setFoods] = useState([]);
    const [isThreeColumn, setIsThreeColumn] = useState(true);

    useEffect(() => {
        axios.get('https://food-shearing-server.vercel.app/available-food')
            .then(res => {
                setFoods(res.data);
            })
            .catch(err => console.error("Error fetching available foods:", err));
    }, []);

    // at least 1
    const availableFoods = foods.filter(food => food.quantity && parseInt(food.quantity, 10) >= 1);

    const gridLayoutClass = isThreeColumn ? 'lg:grid-cols-3' : 'lg:grid-cols-2';

    return (
        <div className="container mx-auto my-10 px-4">
            <div className="text-center mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800">Available Foods</h1>
            </div>
            <div className="flex justify-center mb-8">
                <button
                    onClick={() => setIsThreeColumn(!isThreeColumn)}
                    className="btn btn-outline btn-primary"
                >
                    {isThreeColumn ? 'Switch to 2-Column Layout' : 'Switch to 3-Column Layout'}
                </button>
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 ${gridLayoutClass} gap-6`}>
                {availableFoods.map((food) => (
                    <div key={food._id} className="card bg-base-100 shadow-xl border mx-auto w-full">
                        <figure>
                            <img src={food.foodImage} alt={food.foodName} className="h-52 w-full object-cover" />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">{food.foodName}</h2>
                            <p><span className="font-semibold">Quantity:</span> {food.quantity}</p>
                            <p><span className="font-semibold">Pickup Location:</span> {food.pickupLocation}</p>
                            
                            <div className="flex items-center mt-2">
                                <p className="font-semibold mr-2">Donated by:</p>
                                <div className="flex items-center gap-2">
                                
                                    <span>{food.donorName}</span>
                                </div>
                            </div>

                            <div className="card-actions justify-end mt-4">
                                <Link to={`/foods/${food._id}`}>
                                    <button className="btn btn-sm btn-primary">View Details</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AvailableFoods;