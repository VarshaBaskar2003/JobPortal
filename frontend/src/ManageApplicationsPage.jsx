import React, { useEffect, useState } from 'react'
import { NavLink , useNavigate } from "react-router-dom";

export default function ManageApplicationsPage() {

    const isSuperuser = localStorage.getItem("isSuperuser") === "true";

    useEffect(() => {
        if (!isSuperuser) {
            navigate("/jobs");
        }
    }, [isSuperuser, navigate]);


    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("userId");
        localStorage.removeItem("username");
        localStorage.removeItem("isSuperuser");
        navigate("/login");
    };
    const [jobs, setJobs] = useState([]);
    const [selectedJob, setSelectedJob] = useState(null);
    const [applications, setApplications] = useState([]);
    
    const username = localStorage.getItem("username");
    
    // Fetch all jobs to allow recruiter to select one
    useEffect(() => {
        fetch("http://127.0.0.1:8000/jobs/")
        .then(res => res.json())
        .then(setJobs)
        .catch(err => console.error("Failed to fetch jobs:", err));
    }, []);

    // Fetch applications for selected job
    useEffect(() => {
        if (selectedJob) {
            fetch(`http://127.0.0.1:8000/jobs/${selectedJob}/applications/`)
            .then(res => res.json())
            .then(setApplications)
            .catch(err => console.error("Failed to fetch applications:", err));
        } else {
            setApplications([]);
        }
    }, [selectedJob]);

    const handleStatusUpdate = async (appId, newStatus) => {
        try {
            const res = await fetch(`http://127.0.0.1:8000/applications/${appId}/status/`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status: newStatus, user_id: localStorage.getItem("userId") })
            });

            if (res.ok) {
                // Update local state to reflect change quickly
                setApplications(prev => prev.map(app => 
                    app.id === appId ? { ...app, status: newStatus } : app
                ));
            } else {
                alert("Failed to update status");
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
                    <NavLink to="/jobs" className="text-xl font-bold text-blue-700">JobPortal</NavLink>

                    <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
                        <NavLink to="/jobs" className="hover:text-blue-700">Jobs</NavLink>
                        {isSuperuser && (<NavLink to="/post-job" className="hover:text-blue-700">Post a Job</NavLink>)}
                        {isSuperuser && (<NavLink to="/manage-applications" className="text-blue-700 border-b-2 border-blue-700 pb-1">Manage Applications</NavLink>)}
                        <NavLink to="/my-applications" className="hover:text-blue-700">My Applications</NavLink>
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

            <main className="mx-auto w-full max-w-7xl px-6 py-8 flex-1 grid grid-cols-1 md:grid-cols-4 gap-6">
                
                {/* Sidebar: Job List */}
                <div className="md:col-span-1 bg-white border rounded-lg p-4 self-start max-h-[80vh] overflow-y-auto">
                    <h3 className="font-semibold text-gray-900 mb-4 border-b pb-2">Your Job Postings</h3>
                    {jobs.length === 0 ? (
                        <p className="text-sm text-gray-500 text-center py-4">No jobs available.</p>
                    ) : (
                        <div className="space-y-2">
                            {jobs.map(job => (
                                <button 
                                    key={job.id}
                                    onClick={() => setSelectedJob(job.id)}
                                    className={`w-full text-left p-3 rounded-md text-sm transition ${
                                        selectedJob === job.id 
                                        ? "bg-blue-50 border-blue-200 border text-blue-800 font-medium" 
                                        : "hover:bg-gray-100 border border-transparent text-gray-700"
                                    }`}
                                >
                                    <div className="truncate">{job.title}</div>
                                    <div className="text-xs text-gray-500 mt-1">{job.company}</div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Main Area: Applicants */}
                <div className="md:col-span-3">
                    <div className="bg-white border rounded-lg p-6 min-h-[500px]">
                        {!selectedJob ? (
                            <div className="flex h-full items-center justify-center text-gray-500 py-20">
                                Select a job from the left to view applications.
                            </div>
                        ) : (
                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-xl font-bold text-gray-900">
                                        Applicants ({applications.length})
                                    </h2>
                                </div>
                                
                                {applications.length === 0 ? (
                                    <div className="text-center text-gray-500 py-10 border-2 border-dashed rounded-lg">
                                        No one has applied to this job yet.
                                    </div>
                                ) : (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left text-sm whitespace-nowrap">
                                            <thead className="bg-gray-50 text-gray-600 border-b">
                                                <tr>
                                                    <th className="py-3 px-4 font-medium">Applicant Name</th>
                                                    <th className="py-3 px-4 font-medium">Applied On</th>
                                                    <th className="py-3 px-4 font-medium">Status</th>
                                                    <th className="py-3 px-4 font-medium text-right">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y text-gray-800">
                                                {applications.map(app => (
                                                    <tr key={app.id} className="hover:bg-gray-50 transition">
                                                        <td className="py-3 px-4 font-medium">{app.applicant_name} ({app.applicant})</td>
                                                        <td className="py-3 px-4 text-gray-500">
                                                            {new Date(app.applied_on).toLocaleDateString()}
                                                        </td>
                                                        <td className="py-3 px-4">
                                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold 
                                                                ${app.status === 'applied' ? 'bg-blue-100 text-blue-800' : 
                                                                app.status === 'shortlisted' ? 'bg-yellow-100 text-yellow-800' :
                                                                app.status === 'hired' ? 'bg-green-100 text-green-800' :
                                                                'bg-red-100 text-red-800'}`}>
                                                                {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                                            </span>
                                                        </td>
                                                        <td className="py-3 px-4 text-right">
                                                            <select 
                                                                value={app.status}
                                                                onChange={(e) => handleStatusUpdate(app.id, e.target.value)}
                                                                className="border border-gray-300 rounded text-sm px-2 py-1 outline-none focus:border-blue-500"
                                                            >
                                                                <option value="applied">Applied</option>
                                                                <option value="shortlisted">Shortlist</option>
                                                                <option value="hired">Hire</option>
                                                                <option value="rejected">Reject</option>
                                                            </select>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

            </main>
        </div>
    )
}
