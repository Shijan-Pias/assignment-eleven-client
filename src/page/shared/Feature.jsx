import React, { use } from 'react';
import FoodCard from './FoodCard';
import { Link } from 'react-router';

const Feature = ({foodsPromise}) => {
    const foods = use(foodsPromise)
    return (
        <div className='mx-10'>
            <h1 className='text-center font-bold text-4xl text-emerald-400 mt-10'>Featured Foods</h1>
           <div className='grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6'>
            {
                foods.map(food=><FoodCard key={food._id} food={food}></FoodCard>)
            }
           </div>
          <Link to='/available-food'><button className="btn btn-accent w-full mb-10">Show All</button></Link>
        </div>
    );
};

export default Feature;