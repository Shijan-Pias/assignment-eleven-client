import React from 'react';

const ImpactSection = () => {
    const stats = [
        { value: '1,200+', label: 'Meals Shared' },
        { value: '150+', label: 'Active Donors' },
        { value: '300+', label: 'Families Helped' },
        { value: '5+', label: 'Cities Served' },
    ];

    return (
        <div className="py-12 my-10 px-4 bg-teal-600 text-white rounded-xl mx-10">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Together, We're Making a Difference
                    </h2>
                    <p className="opacity-80 mt-2">Our community's collective effort is turning surplus into sustenance.</p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center p-4">
                            <p className="text-4xl font-extrabold">{stat.value}</p>
                            <p className="text-lg opacity-90 mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ImpactSection;