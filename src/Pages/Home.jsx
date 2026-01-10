import React from 'react'
import MainLayout from '../Templates/MainLayout'

const Home = () => {
    return (
        <MainLayout>
            <div className="bg-blue-100">
            <img src="photo.jpg" alt="photo" className="w-screen h-screen object-contain"/>
            </div>
        </MainLayout>
    )
}

export default Home