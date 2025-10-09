import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../component/Root/Root';
import Errorpage from '../Pages/ErrorPage/Errorpage';
import Home from '../Pages/Home/Home';
import Installation from '../component/Installation/Installation';
import Applications from '../component/Applications/Applications';
import AppDetails from '../component/AppDetails/AppDetails';


export const router = createBrowserRouter([{
    path:'/',
    Component: Root,
    errorElement: <Errorpage></Errorpage>,
    hydrateFallbackElement:<p>Loading....</p>,
    children:[
        {
            index:true,
            path:'/',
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
        {
            path:'/details/:id',
            Component:AppDetails
        },

        {
            path:'*',
            Component:Errorpage
        }
    ]
}
])