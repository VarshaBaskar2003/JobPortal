import React from 'react'
import { NavLink , useNavigate } from "react-router-dom";

export default function ServicesPage() {

    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("userId");
        localStorage.removeItem("username");
        localStorage.removeItem("isSuperuser");
        navigate("/login");
    };
    const username = localStorage.getItem("username");

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
                    <NavLink to="/jobs" className="text-xl font-bold text-blue-700">JobPortal</NavLink>

                    <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
                        <NavLink to="/jobs" className="hover:text-blue-700">Jobs</NavLink>
                        <NavLink to="/companies" className="hover:text-blue-700">Companies</NavLink>
                        <NavLink to="/services" className="text-blue-700 border-b-2 border-blue-700 pb-1">Services</NavLink>
                        {!username && <NavLink to="/register" className="hover:text-blue-700">Register</NavLink>}
                    </nav>

                    <div className="flex items-center gap-4">
                        {username ? (
                            <>
                                <span className="text-sm text-gray-600">Hello, {username || "User"}</span>
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">
                                    {username[0].toUpperCase()}
                                </div>
                        <button onClick={handleLogout} className="text-sm text-red-600 hover:text-red-800 font-medium ml-2">Logout</button>
                            </>
                        ) : (
                            <NavLink to="/login" className="text-sm font-medium text-blue-700 border border-blue-700 rounded px-4 py-1.5 hover:bg-blue-50">Log In</NavLink>
                        )}
                    </div>
                </div>
            </header>

            <main className="mx-auto w-full max-w-7xl px-6 py-12 flex-1">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900">Our Premium Services</h1>
                    <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
                        Elevate your career with our specialized services designed to help you stand out to recruiters and land your dream job faster.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white border text-center rounded-lg p-8 hover:shadow-lg transition cursor-pointer group">
                        <div className="h-16 w-16 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl group-hover:scale-110 transition">
                            📝
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">Resume Building</h3>
                        <p className="text-sm text-gray-500 mt-3">
                            Get a professionally crafted resume that bypasses ATS systems and catches recruiters' eyes instantly.
                        </p>
                    </div>

                    <div className="bg-white border text-center rounded-lg p-8 hover:shadow-lg transition cursor-pointer group">
                        <div className="h-16 w-16 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl group-hover:scale-110 transition">
                            🎤
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">Mock Interviews</h3>
                        <p className="text-sm text-gray-500 mt-3">
                            Practice with industry experts and receive personalized feedback to ace your next technical or HR round.
                        </p>
                    </div>

                    <div className="bg-white border text-center rounded-lg p-8 hover:shadow-lg transition cursor-pointer group">
                        <div className="h-16 w-16 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl group-hover:scale-110 transition">
                            ⭐
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">Premium Profile</h3>
                        <p className="text-sm text-gray-500 mt-3">
                            Highlight your profile to top recruiters. Premium members get 3x more visibility and direct interview calls.
                        </p>
                    </div>
                </div>
            </main>

            <footer className="border-t bg-white">
                <div className="mx-auto max-w-7xl px-6 py-6 text-center text-sm text-gray-500">
                    © 2026 JobPortal.com | All rights reserved
                </div>
            </footer>
        </div>
    )
}
