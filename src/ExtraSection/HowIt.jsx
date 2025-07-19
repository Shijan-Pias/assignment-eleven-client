import React from 'react';

const HowItWorks = () => {
    const steps = [
        {
            title: 'Add a Meal',
            description: 'If you have surplus food, easily list it on our platform with a few details and a photo.'
        
        },
        {
            title: 'Find Available Food',
            description: 'Browse listings from generous donors in your area. Our map makes it easy to find what’s nearby.',
            
        },
        {
            title: 'Request & Pick Up',
            description: 'Request a meal you need and coordinate a safe and convenient pickup with the donor.',
            
        },
    ];

    return (
        <div className="bg-gray-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                        Sharing Made Simple
                    </h2>
                    <p className="text-gray-600 mt-2">Follow these three easy steps to join our community.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                            <p className="text-gray-500">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;