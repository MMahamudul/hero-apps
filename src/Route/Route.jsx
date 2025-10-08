import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../component/Root/Root';
import Errorpage from '../Pages/ErrorPage/Errorpage';
import Home from '../Pages/Home/Home';
import Apps from '../component/Apps/Apps';
import Installation from '../component/Installation/Installation';


export const router = createBrowserRouter([{
    path:'/',
    Component: Root,
    errorElement: <Errorpage></Errorpage>,
    hydrateFallbackElement: <p>Loading</p>
    children:[
        {
            index:true,
            path:'/',
            loader: ()=> fetch('./homeData.json'),
            Component:Home
        },
        {
            path:'/apps',
            Component:Apps
        },
        {
            path:'/installation',
            Component:Installation
        },


    ]
}
])