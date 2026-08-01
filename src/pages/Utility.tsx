import { Link } from 'react-router-dom';

export function NotFound() { return <div className="card mx-auto max-w-xl text-center"><p className="text-7xl font-bold">404</p><h1 className="mt-4 text-2xl font-bold">Page not found</h1><p className="mt-2 text-slate-500">The route you requested does not exist.</p><Link className="btn-primary mt-6" to="/">Return home</Link></div>; }
export function Maintenance() { return <main className="grid min-h-screen place-items-center p-6"><section className="card max-w-xl text-center"><p className="text-sm font-semibold text-brand-500">Maintenance mode</p><h1 className="mt-3 text-3xl font-bold">We are upgrading your command center.</h1><p className="mt-3 text-slate-500">Please check back shortly.</p></section></main>; }
export function LoadingPage() { return <main className="grid min-h-screen place-items-center"><div className="size-12 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" /></main>; }
