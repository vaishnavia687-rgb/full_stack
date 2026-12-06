
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

import { Button } from './ui/button';
import { Input } from './ui/input';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from './ui/card';

function Login() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage('');

            // Send login request with cookie credentials
            const response = await api.post(
                '/auth/login',
                formData,
                {
                    withCredentials: true
                }
            );

            const data = response.data;

            // Store user details only
            localStorage.setItem(
                'user',
                JSON.stringify(data.user)
            );

            setMessage(data.msg || 'Login successful');

            alert('Login successful!');

            navigate('/task');

        } catch (error) {
            console.error('Login error:', error);

            setMessage(
                error.response?.data?.msg || 'Login failed'
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

            <Card className="w-full max-w-md shadow-lg">

                <CardHeader>
                    <CardTitle className="text-2xl text-center">
                        Welcome Back
                    </CardTitle>

                    <p className="text-center text-sm text-gray-500">
                        Login to your account
                    </p>
                </CardHeader>

                <CardContent>

                    <form onSubmit={handleLogin} className="space-y-4">

                        <Input
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <Input
                            name="password"
                            type="password"
                            placeholder="Enter password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </Button>

                    </form>

                    {message && (
                        <p className="text-center text-sm mt-4">
                            {message}
                        </p>
                    )}

                    <p className="text-center text-sm mt-4">
                        Don't have an account?{' '}
                        <Link
                            to="/register"
                            className="text-blue-600 font-semibold"
                        >
                            Register
                        </Link>
                    </p>

                </CardContent>

            </Card>

        </div>
    );
}

export default Login;
