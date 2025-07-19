import React from 'react';
import { Link } from 'react-router';

const FoodCard = ({food}) => {
    const {foodName,_id,foodImage,foodQuantity,pickupLocation,expiredDate,donorImage,donorName} =food
    
    return (
       <div className=" my-10">
    
        <div  className="card bg-base-100 shadow-md">
            <figure>
                <img src={foodImage} alt={foodName} className="h-48 w-full object-cover" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{foodName}</h2>
                <p>Quantity: <span className="font-semibold">{foodQuantity}</span></p>
                <p>Pickup Location: <span className="font-semibold">{pickupLocation}</span></p>
                <p>Expire Date: <span className="font-semibold">{expiredDate}</span></p>
                <div className="flex items-center gap-3 mt-4">
                    <img src={donorImage} className="w-8 h-8 rounded-full" alt="donor" />
                    <p className="font-semibold">{donorName}</p>
                </div>
                <Link to={`/foods/${_id}`} className="btn btn-primary mt-3">View Details</Link>
            </div>
        </div>
    
</div>

    );
};

export default FoodCard;