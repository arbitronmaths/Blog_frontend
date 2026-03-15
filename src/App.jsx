import {BrowserRouter, Routes, Route} from 'react-router-dom';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import { useState } from 'react';
import MyBlogs from './pages/Myblogs';
import BlogDetails from './pages/BlogDetails';
import CreateBlog from './pages/Createblog';
import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home';
import './App.css'

function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/register" element={<Register />} />

        <Route path="/login" element={ <Login />} />

        <Route path="/create-blog" 
        element={
          <ProtectedRoute>
            <CreateBlog />
          </ProtectedRoute>
        } 
        />

        <Route path="/my-blogs" 
        element={
          <ProtectedRoute>
            <MyBlogs />
          </ProtectedRoute>
        } />

        <Route path="/blog/:id" element={<BlogDetails />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App
