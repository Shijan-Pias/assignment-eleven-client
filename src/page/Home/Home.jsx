import React, { Suspense } from 'react';
import Banner from '../shared/Banner';
import Feature from '../shared/Feature';
import HowItWorks from '../../ExtraSection/HowIt';
import ImpactSection from '../../ExtraSection/ImpackSection';
import AboutUs from '../shared/About';


const foodsPromise = fetch('https://food-shearing-server.vercel.app/featured-Foods').then(res => res.json())
const Home = () => {

    return (
        <div>
            <Banner></Banner>
            <Suspense fallback={'loading the earth'}>
                <Feature foodsPromise={foodsPromise}></Feature>
            </Suspense>
            <HowItWorks></HowItWorks>
            <ImpactSection></ImpactSection>
            <AboutUs></AboutUs>


        </div>
    );
};

export default Home;