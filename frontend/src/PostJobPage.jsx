import React from 'react';
import { useEffect } from 'react';
import { useActionState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

export default function PostJobPage() {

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
    const username = localStorage.getItem("username");
    const userId = localStorage.getItem("userId");

    async function postJobAction(_, formData) {
        const json = Object.fromEntries(formData);
        json.created_by = userId;

        const res = await fetch('http://127.0.0.1:8000/jobs/', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(json)
        });

        const data = await res.json();
        if (res.ok) {
            return { message: "Job posted successfully!", success: true, id: data.id }
        }
        return { message: "Failed to post job.", success: false }
    }

    const [result, formAction, isPending] = useActionState(postJobAction, null, {
        withPending: true
    });

    if (result?.success) {
        setTimeout(() => navigate('/jobs'), 1500);
    }

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
                    <NavLink to="/jobs" className="text-xl font-bold text-blue-700">JobPortal</NavLink>

                    <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
                        <NavLink to="/jobs" className="hover:text-blue-700">Jobs</NavLink>
                        {isSuperuser && (<NavLink to="/post-job" className="text-blue-700 border-b-2 border-blue-700 pb-1">Post a Job</NavLink>)}
                        {isSuperuser && (<NavLink to="/manage-applications" className="hover:text-blue-700">Manage Applications</NavLink>)}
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

            <main className="min-h-[calc(100vh-140px)] px-4 py-10">
                <div className="max-w-2xl mx-auto rounded-lg border bg-white p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Create a Job Posting</h2>
                    
                    <form action={formAction} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Job Title</label>
                            <input required type="text" name="title" placeholder="e.g. Senior Frontend Developer"
                                className="mt-1 w-full rounded border border-gray-300 px-3 py-2
                                focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Company Name</label>
                            <input required type="text" name="company" placeholder="e.g. TechCorp Inc."
                                className="mt-1 w-full rounded border border-gray-300 px-3 py-2
                                focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Location</label>
                                <input required type="text" name="location" placeholder="e.g. Remote, New York"
                                    className="mt-1 w-full rounded border border-gray-300 px-3 py-2
                                    focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Salary Range</label>
                                <input type="text" name="salary_range" placeholder="e.g. $80k - $120k"
                                    className="mt-1 w-full rounded border border-gray-300 px-3 py-2
                                    focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Job Description</label>
                            <textarea required name="description" rows="5" placeholder="Describe the role, responsibilities, and requirements..."
                                className="mt-1 w-full rounded border border-gray-300 px-3 py-2
                                focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none"></textarea>
                        </div>

                        <button
                            type="submit" disabled={isPending}
                            className="w-full rounded-lg bg-blue-700 py-2.5 mt-4
                                       font-semibold text-white hover:bg-blue-800
                                       focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        >
                            {isPending ? "Posting..." : "Post Job"}
                        </button>

                        {result && (
                            <p className={`text-center text-sm mt-4 font-medium ${result.success ? "text-green-600" : "text-red-600"}`}>
                                {result.message} {result.success && "Redirecting..."}
                            </p>
                        )}
                    </form>
                </div>
            </main>

            <footer className="border-t bg-white mt-auto">
                <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-gray-500">
                    © 2026 JobPortal.com | All rights reserved
                </div>
            </footer>
        </div>
    )
}
