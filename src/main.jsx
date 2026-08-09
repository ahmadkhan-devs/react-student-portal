import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider, Routes } from 'react-router-dom'
import Home from './Components/Home'
import Layout from './Layout'
import About from './Components/About'
import Contact from './Components/Contact'
import Students from './Components/Students'
import StudentDetail from './Components/Studentdetails'


 
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path ="/" element = {<Layout/>}>
          <Route index element = {<Home/>}/>
          <Route path='/about' element = {<About/>}/>
          <Route path='/contact' element = {<Contact/>}/>
          <Route path='/students' element = {<Students/>}/>
          <Route path="/students/:id" element={<StudentDetail />} />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>,
)
