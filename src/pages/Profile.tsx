import toast from 'react-hot-toast';
import { Page } from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export default function Profile() { const { user } = useAuth(); const { toggleTheme } = useTheme(); return <Page><section className="card max-w-3xl"><div className="mb-6 flex items-center gap-4"><div className="grid size-20 place-items-center rounded-3xl bg-brand-500 text-2xl font-bold text-white">{user?.name.charAt(0)}</div><div><h2 className="text-2xl font-bold">{user?.name}</h2><p className="text-slate-500">{user?.email}</p></div></div><div className="grid gap-4 md:grid-cols-2"><input className="input" defaultValue={user?.name}/><input className="input" defaultValue={user?.email}/><input className="input" type="file"/><button className="btn-secondary" onClick={toggleTheme}>Toggle theme</button></div><button className="btn-primary mt-5" onClick={() => toast.success('Profile settings saved')}>Save profile</button></section></Page>; }
