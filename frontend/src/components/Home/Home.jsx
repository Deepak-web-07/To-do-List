import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate = useNavigate();
    return (
        <>
            <div className='text-white h-screen w-full flex items-center justify-center p-5'>
                <div className='text-center'>
                    <h1 className='text-6xl font-semibold'>
                        Organize Your <span className='text-orange-500'>Tasks</span> <br />
                        And Life, finally.
                    </h1>
                    <p className='text-xl mt-4 mb-6 text-gray-300 text-center'>
                        Become focused, organized, and productive with <br /> our task management app
                    </p>
                    <button
                        className='rounded-md px-4 py-3 text-sm font-medium text-white text-3xl bg-orange-500'
                        onClick = {() => navigate('/todo')}
                    >Make Todo List</button>
                </div>
            </div>
        </>
    )
}

export default Home