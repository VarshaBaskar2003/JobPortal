import React, { useEffect, useState } from 'react'
import { NavLink , useNavigate } from "react-router-dom";

export default function MyApplicationsPage() {

    const isSuperuser = localStorage.getItem("isSuperuser") === "true";

    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("userId");
        localStorage.removeItem("username");
        localStorage.removeItem("isSuperuser");
        navigate("/login");
    };
    const [applications, setApplications] = useState([]);
    const username = localStorage.getItem("username");
    const userId = localStorage.getItem("userId");

    useEffect(() => {
        if (userId) {
            fetch(`http://127.0.0.1:8000/my-applications/${userId}/`)
            .then(res => res.json())
            .then(setApplications)
            .catch(err => console.error("Failed to fetch applications:", err))
        }
    }, [userId]);

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
                    <NavLink to="/jobs" className="text-xl font-bold text-blue-700">JobPortal</NavLink>

                    <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
                        <NavLink to="/jobs" className="hover:text-blue-700">Jobs</NavLink>
                        {isSuperuser && (<NavLink to="/post-job" className="hover:text-blue-700">Post a Job</NavLink>)}
                        {isSuperuser && (<NavLink to="/manage-applications" className="hover:text-blue-700">Manage Applications</NavLink>)}
                        <NavLink to="/my-applications" className="text-blue-700 border-b-2 border-blue-700 pb-1">My Applications</NavLink>
                    </nav>

                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">Hello, {username || "User"}</span>
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">
                            {username ? username[0].toUpperCase() : "U"}
                        </div>
                        <button onClick={handleLogout} className="text-sm text-red-600 hover:text-red-800 font-medium ml-2">Logout</button>
                    </div>
                </div>
            </header>

            <main className="mx-auto w-full max-w-5xl px-6 py-8 flex-1">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold">My Applications</h2>
                    <p className="mt-1 text-sm text-gray-500">Track the status of your recent job applications</p>
                </div>

                <div className="space-y-4">
                    {applications.length === 0 ? (
                        <div className="rounded-lg border bg-white p-10 text-center text-gray-500">
                            You haven't applied to any jobs yet.
                            <div className="mt-4">
                                <NavLink to="/jobs" className="text-blue-700 hover:underline font-medium">Browse Jobs</NavLink>
                            </div>
                        </div>
                    ) : applications.map(app => (
                        <div key={app.id} className="rounded-lg border bg-white p-5 transition hover:shadow-md flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-semibold text-blue-700">{app.job.title}</h3>
                                <p className="mt-1 text-sm text-gray-700">{app.job.company}</p>
                                <p className='text-gray-500 text-xs mt-1'>Applied on: {new Date(app.applied_on).toLocaleDateString("en-US", {
                                    month:"short", day:"numeric", year:"numeric"
                                })}</p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold 
                                    ${app.status === 'applied' ? 'bg-blue-100 text-blue-800' : 
                                      app.status === 'shortlisted' ? 'bg-yellow-100 text-yellow-800' :
                                      app.status === 'hired' ? 'bg-green-100 text-green-800' :
                                      'bg-red-100 text-red-800'}`}>
                                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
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
