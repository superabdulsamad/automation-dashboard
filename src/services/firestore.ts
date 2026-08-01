import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc, type DocumentData } from 'firebase/firestore';
import { db } from '../firebase/config';

export function subscribeCollection<T extends { id: string }>(name: string, fallback: T[], callback: (items: T[]) => void) {
  if (!db) { callback(fallback); return () => undefined; }
  return onSnapshot(query(collection(db, name), orderBy('createdAt', 'desc')), (snapshot) => callback(snapshot.docs.map((item) => ({ id: item.id, ...(item.data() as DocumentData) }) as T)));
}
export const createDocument = <T extends object>(name: string, data: T) => db ? addDoc(collection(db, name), data) : Promise.resolve({ id: crypto.randomUUID() });
export const updateDocument = <T extends object>(name: string, id: string, data: Partial<T>) => db ? updateDoc(doc(db, name, id), data) : Promise.resolve();
export const deleteDocument = (name: string, id: string) => db ? deleteDoc(doc(db, name, id)) : Promise.resolve();
