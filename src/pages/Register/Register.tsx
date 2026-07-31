import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../features/auth/contex/useAuth';
import type { RegisterCredentials } from '../../features/auth/types/auth.types';

const Register = () => {
    const { register, isLoading, error } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState<RegisterCredentials>({ email: '', password: '', username: '' });

    const handleSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        try {
            await register(form);
            navigate('/dashboard');
        } catch {
            console.log(error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h1>Register</h1>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <input
                placeholder="Nama"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
            />
            <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
            />
            <input
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
            />
            <button type="submit" disabled={isLoading}>
                {isLoading ? "Memproses..." : "Register"}
            </button>

            <p>Sudah punya akun? <Link to="/login">Login</Link></p>
        </form>
    );
};

export default Register;