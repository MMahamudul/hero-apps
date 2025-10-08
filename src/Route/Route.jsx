import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../component/Root/Root';
import Errorpage from '../Pages/ErrorPage/Errorpage';
import Home from '../Pages/Home/Home';
import Installation from '../component/Installation/Installation';
import Applications from '../component/Applications/Applications';


export const router = createBrowserRouter([{
    path:'/',
    Component: Root,
    errorElement: <Errorpage></Errorpage>,
    hydrateFallbackElement:<p>Loading....</p>,
    children:[
        {
            index:true,
            path:'/',
            loader: ()=> fetch('./homeData.json'),
            Component:Home
        },
        {
            path:'/apps',
            Component:Applications
        },
        {
            path:'/installation',
            Component:Installation
        },


    ]
}
])