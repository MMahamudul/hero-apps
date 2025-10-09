import React from 'react';
import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';
import { useNavigation } from 'react-router';

const Root = () => {
    const navigation = useNavigation();
    const isNavigate = Boolean(navigation.location)
    
    return (
        <div className='flex flex-col min-h-screen max-w-6xl mx-auto'>
            <Navbar></Navbar>
            
            <div className='flex-1'>
                {isNavigate && <span className="loading loading-spinner text-error"></span>}
                <Outlet></Outlet>
            </div>
            
            <Footer></Footer>
        </div>
    );
};

export default Root;
