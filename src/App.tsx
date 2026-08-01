import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Protected } from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CRM from './pages/CRM';
import Tasks from './pages/Tasks';
import Assistant from './pages/Assistant';
import Attendance from './pages/Attendance';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import { Maintenance, NotFound } from './pages/Utility';

const router = createBrowserRouter([{ path: '/login', element: <Login /> }, { path: '/maintenance', element: <Maintenance /> }, { path: '/', element: <Protected />, children: [{ index: true, element: <Dashboard /> }, { path: 'crm', element: <CRM /> }, { path: 'tasks', element: <Tasks /> }, { path: 'assistant', element: <Assistant /> }, { path: 'attendance', element: <Attendance /> }, { path: 'analytics', element: <Analytics /> }, { path: 'profile', element: <Profile /> }, { path: 'settings', element: <Settings /> }, { path: '*', element: <NotFound /> }] }]);
export default function App() { return <RouterProvider router={router} />; }
