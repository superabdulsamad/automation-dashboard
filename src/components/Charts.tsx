import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const chartData = [
  { name: 'Mon', tasks: 18, leads: 8, ai: 34 }, { name: 'Tue', tasks: 24, leads: 11, ai: 48 }, { name: 'Wed', tasks: 20, leads: 16, ai: 52 }, { name: 'Thu', tasks: 31, leads: 13, ai: 61 }, { name: 'Fri', tasks: 28, leads: 19, ai: 74 }
];
export function ProductivityChart() { return <ResponsiveContainer width="100%" height={260}><AreaChart data={chartData}><defs><linearGradient id="tasks" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.35}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" opacity={0.12}/><XAxis dataKey="name"/><YAxis/><Tooltip/><Area type="monotone" dataKey="tasks" stroke="#3b82f6" fill="url(#tasks)" strokeWidth={3}/></AreaChart></ResponsiveContainer>; }
export function ConversionChart() { return <ResponsiveContainer width="100%" height={260}><BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" opacity={0.12}/><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="leads" radius={[12,12,0,0]} fill="#10b981"/><Bar dataKey="ai" radius={[12,12,0,0]} fill="#8b5cf6"/></BarChart></ResponsiveContainer>; }
