import { useAuth } from '../../features/auth/contex/useAuth';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };
    return (
        <div>
            <h1>Profil</h1>
            <p>Nama: {user?.username}</p>
            <p>Email: {user?.email}</p>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default Dashboard;