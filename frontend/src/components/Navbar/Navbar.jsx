import { GiNotebook } from "react-icons/gi";
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
    // This hook forces a re-render when the route changes
    useLocation();

    // Check if user is logged in
    const isLoggedIn = !!localStorage.getItem('user');

    return (
        <header
            as="nav"
            className="relative bg-gray-800/50 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10"
        >
            <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-0">
                <div className="relative flex h-16 items-center justify-between">
                    <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                    </div>
                    <div className="flex items-center">
                        <h1 className='text-3xl font-bold text-orange-500 flex items-center '>
                            <GiNotebook />
                            &nbsp;
                            TODO
                        </h1>
                    </div>
                    <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-end">
                        <div className="hidden sm:ml-6 sm:block">
                            <div className="flex space-x-4">
                                <Link className='rounded-md px-3 py-2 text-sm font-medium text-white text-3xl' to="/">
                                    Home
                                </Link>
                                <Link className='rounded-md px-3 py-2 text-sm font-medium text-white text-3xl' to="/about">
                                    About Us
                                </Link>
                                <Link className='rounded-md px-3 py-2 text-sm font-medium text-white text-3xl' to="/todo">
                                    Todo
                                </Link>
                                <div className="flex space-x-4">
                                    {!isLoggedIn ? (
                                        <>
                                            <Link className='rounded-full px-3 py-2 text-sm font-medium text-white text-3xl bg-orange-500' to="/signup">
                                                SignUp
                                            </Link>
                                            <Link className='rounded-full px-3 py-2 text-sm font-medium text-white text-3xl bg-orange-500' to="/signin">
                                                SignIn
                                            </Link>
                                        </>
                                    ) : (
                                        <Link className='rounded-full px-3 py-2 text-sm font-medium text-white text-3xl bg-orange-500' to="/logout">
                                            Logout
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                    </div>
                </div>
            </div>
        </header>
    )
}