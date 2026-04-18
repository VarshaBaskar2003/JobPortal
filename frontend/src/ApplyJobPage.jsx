import React from 'react'
import { useActionState } from 'react';
import { NavLink, useParams , useNavigate } from "react-router-dom";



export default function ApplyJobPage() {

    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("userId");
        localStorage.removeItem("username");
        localStorage.removeItem("isSuperuser");
        navigate("/login");
    };

    const [result, formAction, isPending] = useActionState(applyJobAction, null, {
        withPending: true
    });

    const { jobId } = useParams();
    const userId = localStorage.getItem("userId");
    const username = localStorage.getItem("username");
    const [alreadyApplied, setAlreadyApplied] = React.useState(false);
    const [jobDetail, setJobDetail] = React.useState(null);

    React.useEffect(() => {
        if (userId) {
            fetch(`http://127.0.0.1:8000/my-applications/${userId}/`)
            .then(res => res.json())
            .then(data => {
                if (data.some(app => app.job.id.toString() === jobId)) {
                    setAlreadyApplied(true);
                }
            })
            .catch(console.error)
        }

        fetch(`http://127.0.0.1:8000/jobs/${jobId}/detail/`)
        .then(res => res.json())
        .then(data => {
            if(!data.message) {
                setJobDetail(data);
            }
        })
        .catch(console.error);

    }, [userId, jobId]);


    async function applyJobAction(_, formData) {
        // const json = Object.fromEntries(formData);


        const res = await fetch('http://127.0.0.1:8000/apply/', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                job: jobId,
                applicant: userId
            })
        });
        const data = await res.json();
        if (res.ok) {
            return { message: data.message, success: true }
        }
        return { message: data.message, success: false }

        // return data.message || "Failed to Apply"
    }

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">

            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
                    <h1 className="text-xl font-bold text-blue-700">JobPortal</h1>

                    <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
                        <NavLink to="/jobs" className="hover:text-blue-700">Jobs</NavLink>
                        <NavLink to="/companies" className="hover:text-blue-700">Companies</NavLink>
                        <NavLink to="/my-applications" className="hover:text-blue-700">My Applications</NavLink>
                    </nav>

                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">Hello, {localStorage.getItem("username")}</span>
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">
                            {username ? username[0].toUpperCase() : "U"}
                        </div>
                        <button onClick={handleLogout} className="text-sm text-red-600 hover:text-red-800 font-medium ml-2">Logout</button>
                    </div>
                </div>
            </header>

            <main className="min-h-[calc(100vh-140px)] px-4">

                <div className="max-w-7xl mx-auto pt-6">
                    <NavLink
                        to="/jobs"
                        className="inline-flex items-center gap-2 mb-4
               text-sm font-medium text-blue-600
               hover:text-blue-700 hover:underline"
                    >
                        ← Back to Jobs
                    </NavLink>
                </div>

                <div className="flex flex-col items-center justify-center py-6 gap-6">
                    {jobDetail && (
                        <div className="w-full max-w-md rounded-lg border bg-white p-6 shadow-sm">
                            <h2 className="text-2xl font-bold text-gray-900">{jobDetail.title}</h2>
                            <p className="text-md font-medium text-blue-700 mt-1">{jobDetail.company}</p>
                            <div className="mt-4 flex flex-col gap-2 text-sm text-gray-600">
                                <span className="flex items-center gap-2">📍 {jobDetail.location}</span>
                                <span className="flex items-center gap-2">💰 {jobDetail.salary_range}</span>
                            </div>
                            <div className="mt-6 border-t pt-4 text-sm text-gray-700">
                                <h3 className="font-semibold text-gray-900 mb-2">Job Description</h3>
                                <p className="whitespace-pre-line">{jobDetail.description || "No description provided."}</p>
                            </div>
                        </div>
                    )}

                    <div className="w-full max-w-md rounded-lg border bg-white p-6 shadow-sm">

                        <h2 className="text-lg font-semibold text-gray-900">
                            Apply for this job
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Your profile will be shared with the recruiter
                        </p>

                        <form action={formAction} className="mt-5 space-y-4">

                            <button
                                disabled={isPending || result?.success || result?.message === "You already have applied!" || alreadyApplied}
                                type="submit"
                                className={`w-full rounded-lg py-2.5 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition
                                    ${(result?.success || result?.message === "You already have applied!" || alreadyApplied) 
                                        ? "bg-gray-400 cursor-not-allowed" 
                                        : "bg-blue-700 hover:bg-blue-800"}`}
                            >
                                {alreadyApplied || result?.message === "You already have applied!" ? "Applied already" : isPending ? "Applying..." : result?.success ? "Applied" : "Apply Now"}
                            </button>


                            {result && <p className={`text-center text-sm   ${result.success ? "text-green-600" : "text-red-600"}`}>
                                {result.message}
                            </p>}

                        </form>
                    </div>
                </div>

            </main>

            <footer className="border-t bg-white">
                <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-gray-500">
                    © 2026 JobPortal.com | All rights reserved
                </div>
            </footer>

        </div>
    )
}