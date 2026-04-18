import { useState } from 'react'
import './App.css'
import RegisterPage from './RegisterPage'
import LoginPage from './LoginPage'
import JobListPage from './JobListPage'
import ApplyJobPage from './ApplyJobPage'
import MyApplicationsPage from './MyApplicationsPage'
import PostJobPage from './PostJobPage'
import ManageApplicationsPage from './ManageApplicationsPage'
import CompaniesPage from './CompaniesPage'
import ServicesPage from './ServicesPage'
import { BrowserRouter, Routes, Route, Navigate} from "react-router-dom"

function App() {

  return (
    <BrowserRouter>
		<Routes>
			<Route path='/' element={<Navigate to="/jobs" replace />} />
			<Route path='/register' element={<RegisterPage/>} />
			<Route path='/login' element={<LoginPage/>} />
			<Route path='/jobs' element={<JobListPage/>} />
			<Route path='/apply/:jobId' element={<ApplyJobPage/>} />
			<Route path='/my-applications' element={<MyApplicationsPage/>} />
			<Route path='/post-job' element={<PostJobPage/>} />
			<Route path='/manage-applications' element={<ManageApplicationsPage/>} />
			<Route path='/companies' element={<CompaniesPage/>} />
			<Route path='/services' element={<ServicesPage/>} />
		</Routes>
    </BrowserRouter>
  )
}

export default App