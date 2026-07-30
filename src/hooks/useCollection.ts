import { useEffect, useState } from 'react';
import { createDocument, deleteDocument, subscribeCollection, updateDocument } from '../services/firestore';

export function useCollection<T extends { id: string }>(name: string, fallback: T[]) {
  const [items, setItems] = useState<T[]>(fallback);
  const [loading, setLoading] = useState(true);
  useEffect(() => { const unsubscribe = subscribeCollection<T>(name, fallback, (data) => { setItems(data); setLoading(false); }); return unsubscribe; }, [name]);
  const add = async (item: Omit<T, 'id'>) => { const optimistic = { ...item, id: crypto.randomUUID() } as T; setItems((current) => [optimistic, ...current]); await createDocument(name, item); };
  const update = async (id: string, patch: Partial<T>) => { setItems((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item))); await updateDocument<T>(name, id, patch); };
  const remove = async (id: string) => { setItems((current) => current.filter((item) => item.id !== id)); await deleteDocument(name, id); };
  return { items, loading, add, update, remove, setItems };
}
