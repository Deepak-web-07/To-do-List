import React from 'react'

const About = () => {
    return (
        <>
            <div className='text-white h-screen w-full flex items-center justify-center p-5'>
                <div className='w-full'>
                    <h1 className='text-6xl py-3 font-bold text-white text-left border-b-3 border-orange-500 w-fit'>About Us</h1>
                    <p className='text-xl mt-4 mb-6 text-gray-300 text-justify tracking-wide'>
                        TODO is a modern and reliable task management platform built to help individuals organize their daily work and personal goals more effectively. In a fast-paced digital world, staying productive can feel overwhelming, which is why we focus on simplicity, clarity, and ease of use. Our application is designed with a clean interface and intuitive workflows that allow users to plan tasks, track progress, and stay focused without distractions.
                        <br />
                        Whether you are a student managing assignments, a professional handling multiple responsibilities, or someone looking to build better daily habits, TODO adapts to your needs. Our mission is to empower users to take control of their time, reduce mental clutter, and turn plans into consistent action—one task at a time.
                    </p>
                </div>
            </div>
        </>
    )
}

export default About