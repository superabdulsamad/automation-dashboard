import type { ReactNode } from 'react';
import { FiX } from 'react-icons/fi';

export function Modal({ title, open, onClose, children }: { title: string; open: boolean; onClose: () => void; children: ReactNode }) {
  if (!open) return null;
  return <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4 backdrop-blur"><div className="card w-full max-w-xl"><div className="mb-6 flex items-center justify-between"><h2 className="text-xl font-bold">{title}</h2><button aria-label="Close dialog" onClick={onClose} className="btn-secondary !p-3"><FiX /></button></div>{children}</div></div>;
}
export function ConfirmDialog({ open, title, body, onCancel, onConfirm }: { open: boolean; title: string; body: string; onCancel: () => void; onConfirm: () => void }) { return <Modal open={open} title={title} onClose={onCancel}><p className="text-slate-500 dark:text-slate-400">{body}</p><div className="mt-6 flex justify-end gap-3"><button className="btn-secondary" onClick={onCancel}>Cancel</button><button className="btn-primary" onClick={onConfirm}>Confirm</button></div></Modal>; }
