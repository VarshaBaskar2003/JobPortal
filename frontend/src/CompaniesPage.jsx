import React from 'react'
import { NavLink , useNavigate } from "react-router-dom";

export default function CompaniesPage() {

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
                        <NavLink to="/companies" className="text-blue-700 border-b-2 border-blue-700 pb-1">Companies</NavLink>
                        {!username && <NavLink to="/services" className="hover:text-blue-700">Services</NavLink>}
                        {username && <NavLink to="/my-applications" className="hover:text-blue-700">My Applications</NavLink>}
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
                    <h1 className="text-3xl font-bold text-gray-900">Top Companies Hiring Now</h1>
                    <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
                        Explore opportunities from top-tier companies globally. Find the right workplace culture and benefits for your career.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Dummy Company Cards */}
                    {[
                        { name: "Google", industry: "Technology", rating: "4.8", openJobs: 124 },
                        { name: "Amazon", industry: "E-Commerce", rating: "4.5", openJobs: 300 },
                        { name: "Microsoft", industry: "Software", rating: "4.6", openJobs: 89 },
                        { name: "Tesla", industry: "Automotive", rating: "4.3", openJobs: 45 },
                        { name: "Meta", industry: "Social Media", rating: "4.4", openJobs: 67 },
                        { name: "Netflix", industry: "Entertainment", rating: "4.7", openJobs: 23 },
                    ].map((company, index) => (
                        <div key={index} className="bg-white border rounded-lg p-6 hover:shadow-lg transition">
                            <h2 className="text-xl font-bold text-gray-900">{company.name}</h2>
                            <p className="text-sm text-gray-500 mt-1">{company.industry}</p>
                            
                            <div className="mt-4 flex items-center justify-between text-sm">
                                <span className="flex items-center text-yellow-500 font-medium">
                                    ⭐ {company.rating}
                                </span>
                                <span className="text-blue-700 bg-blue-50 px-3 py-1 rounded-full font-medium">
                                    {company.openJobs} Jobs
                                </span>
                            </div>
                        </div>
                    ))}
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
