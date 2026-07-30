import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import type { UserProfile } from '../types';

interface AuthState { user: UserProfile | null; loading: boolean; login: (email: string, password: string) => Promise<void>; googleLogin: () => Promise<void>; logout: () => Promise<void>; }
const demoUser: UserProfile = { id: 'demo', name: 'Alex Morgan', email: 'alex@command.ai', role: 'admin', department: 'Operations' };
const AuthContext = createContext<AuthState>({ user: null, loading: false, login: async () => undefined, googleLogin: async () => undefined, logout: async () => undefined });
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => (localStorage.getItem('remember') ? demoUser : null));
  const [loading, setLoading] = useState(false);
  const mapUser = (firebaseUser: { uid: string; displayName: string | null; email: string | null; photoURL?: string | null }): UserProfile => ({ id: firebaseUser.uid, name: firebaseUser.displayName || 'Command Center User', email: firebaseUser.email || '', avatar: firebaseUser.photoURL || undefined, role: 'admin' });
  const login = async (email: string, password: string) => { setLoading(true); try { if (auth) setUser(mapUser((await signInWithEmailAndPassword(auth, email, password)).user)); else setUser({ ...demoUser, email }); } finally { setLoading(false); } };
  const googleLogin = async () => { setLoading(true); try { if (auth) setUser(mapUser((await signInWithPopup(auth, new GoogleAuthProvider())).user)); else setUser(demoUser); } finally { setLoading(false); } };
  const logout = async () => { if (auth) await signOut(auth); localStorage.removeItem('remember'); setUser(null); };
  const value = useMemo(() => ({ user, loading, login, googleLogin, logout }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
