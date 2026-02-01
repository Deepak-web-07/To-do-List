import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import apiClient from "../../api/axiosClient";

const Signin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSignin = async (e) => {
        e.preventDefault();
        try {
            const res = await apiClient.post('/user/signin', { email, password });
            localStorage.setItem('user', JSON.stringify(res.data.user));
            localStorage.setItem('token', res.data.token);
            navigate('/todo');
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Signin failed");
        }
    }

    return (
        <div className="flex items-center justify-center h-[90vh]">
            <div className="w-full max-w-md p-8 bg-gray-800 rounded-lg shadow-xl">
                <h2 className="text-3xl font-bold text-center text-white mb-8">
                    Sign <span className="text-orange-500">In</span>
                </h2>
                <form className="space-y-6" onSubmit={handleSignin}>
                    <div>
                        <label className="block text-sm font-medium text-gray-300" htmlFor="email">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 mt-2 text-white bg-gray-700 border border-gray-600 rounded-md focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                            placeholder="Enter your email"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300" htmlFor="password">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 mt-2 text-white bg-gray-700 border border-gray-600 rounded-md focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                            placeholder="Enter your password"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full px-4 py-2 font-bold text-white bg-orange-500 rounded-md hover:bg-orange-600 focus:outline-none focus:bg-orange-600"
                    >
                        Sign In
                    </button>
                    <div className="text-center text-gray-400">
                        Don't have an account?{" "}
                        <Link to="/signup" className="text-orange-500 hover:underline">
                            Sign Up
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signin