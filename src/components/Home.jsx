import React from 'react';
import Hero from './Hero';
import SecurityStats from './SecurityStats';
import Experience from './Experience';
import Writeups from './Writeups';
import EngineeringCapabilities from './EngineeringCapabilities';
import Projects from './Projects';
import Certifications from './Certifications';

const Home = () => {
    return (
        <>
            <Hero />
            <SecurityStats />
            <Experience />
            <Writeups />
            <EngineeringCapabilities />
            <Projects />
            <Certifications />
        </>
    );
};

export default Home;
