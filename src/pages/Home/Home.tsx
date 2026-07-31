import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    const handleLogin = () => navigate('/login');
    const handleRegister = () => navigate('/register');
    return (
        <div>
            <h1>Selamat Datang di dashboard profile</h1>
            <p>ini adalah website untuk menulis profile kamu</p>
            <button onClick={handleLogin}>Login</button>
            <button onClick={handleRegister}>Register</button>

        </div>

    );
};

export default Home;