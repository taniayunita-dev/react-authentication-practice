import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthProvider from './features/auth/contex/AuthProvider';
import ProtectedRoute from './routes/ProtectedRoutes';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import Home from './pages/Home/Home';
import './App.css';

function App() {

  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/Register' element={<Register />} />
          <Route path='/home' element={<Home />} />
          <Route path='/dashboard' element={<ProtectedRoute> <Dashboard /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter >
  );
}

export default App;
