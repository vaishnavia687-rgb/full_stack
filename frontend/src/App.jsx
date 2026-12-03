
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Register from './components/Register';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Service from './pages/Service';
import ProductDetails from './pages/ProductDetails';
import Task from './pages/Task';
import AIChat from './components/ui/AIChat';

import Login from './components/Login';
import Navbar from './components/Navbar';

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/task" element={<Task />} />
                
                <Route path="/register" element={<Register />} />
                <Route path="/service" element={<Service />} />
                <Route path="/ai" element={<AIChat />} />
                <Route
                    path="/productDetails/:id"
                    element={<ProductDetails />}
                />
            </Routes>
        </>
    );
}

export default App;
