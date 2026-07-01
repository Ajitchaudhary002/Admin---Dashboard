import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import { useContext } from 'react';

const UserDetail = () => {

    const { theme } = useContext(ThemeContext)

    const { id } = useParams();
    const [user, setUser] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchUser() {
            const res = await axios.get(
                `https://jsonplaceholder.typicode.com/users/${id}`
            );
            setUser(res.data);
        }
        fetchUser();
    }, [id]);


    return (
        <div className=''>

            <div
                className={`max-w-md mx-auto px-7 py-4 rounded-2xl shadow-xl border transition-all
                     ${theme === "dark"
                        ? "bg-[#1B2A4D] border-blue-900 text-white"
                        : "bg-white border-gray-200 text-gray-800"
                    }`}
            >

                
                <h1 className="text-xl font-semibold mb-3">
                    User Details
                </h1>

                <div className="flex flex-col items-center">

                    <img
                        src={`https://i.pravatar.cc/150?img=${user.id}`}
                        className="w-22 h-22 rounded-full border-4 border-blue-500 shadow-lg"
                    />

                    <h2 className="text-2xl font-bold mt-3">
                        {user.name}
                    </h2>

                    <p
                        className={`text-sm mt-1
                          ${theme === "dark"
                                ? "text-gray-300"
                                : "text-gray-500"
                            }`}
                    >
                        Product User
                    </p>

                </div>

                <div className="space-y-3 mt-5">

                    <div>
                        <p
                            className={`text-sm
                               ${theme === "dark"
                                    ? "text-gray-400"
                                    : "text-gray-500"
                                }`}
                        >
                            Email
                        </p>

                        <h3 className="font-medium text-lg">
                            {user.email}
                        </h3>
                    </div>

                    <div>
                        <p
                            className={`text-sm
                              ${theme === "dark"
                                    ? "text-gray-400"
                                    : "text-gray-500"
                                }`}
                        >
                            Phone
                        </p>

                        <h3 className="font-medium text-lg">
                            {user.phone}
                        </h3>
                    </div>

                    <div>
                        <p
                            className={`text-sm 
                               ${theme === "dark"
                                    ? "text-gray-400"
                                    : "text-gray-500"
                                }`}
                        >
                            Website
                        </p>

                        <h3 className="font-medium text-lg">
                            {user.website}
                        </h3>
                    </div>

                    <div>
                        <p
                            className={`text-sm
                               ${theme === "dark"
                                    ? "text-gray-400"
                                    : "text-gray-500"
                                }`}
                        >
                            Company
                        </p>

                        <h3 className="font-medium text-lg">
                            {user?.company?.name}
                        </h3>
                    </div>

                    <div>
                        <p
                            className={`text-sm
                               ${theme === "dark"
                                    ? "text-gray-400"
                                    : "text-gray-500"
                                }`}
                        >
                            Address
                        </p>

                        <h3 className="font-medium text-lg">
                            {user?.address?.street},{" "}
                            {user?.address?.city}
                        </h3>

                        <p
                            className={`text-sm
                               ${theme === "dark"
                                    ? "text-gray-400"
                                    : "text-gray-500"
                                }`}
                        >
                            {user?.address?.zipcode}
                        </p>
                    </div>

                </div>

                <button
                    onClick={() => navigate(-1)}
                    className="w-full mt-5 py-3 rounded-xl bg-blue-600
                     hover:bg-blue-700 transition-all duration-300
                      text-white font-medium cursor-pointer"
                >
                    Back to Users
                </button>

            </div>

        </div>
    )
}

export default UserDetail
