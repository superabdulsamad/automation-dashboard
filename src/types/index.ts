export type Role = 'admin' | 'manager' | 'member';
export type LeadStatus = 'New' | 'Qualified' | 'Proposal' | 'Won' | 'Lost';
export type TaskStatus = 'Todo' | 'In Progress' | 'Completed';
export type Priority = 'Low' | 'Medium' | 'High';

export interface UserProfile { id: string; name: string; email: string; role: Role; avatar?: string; department?: string; }
export interface Lead { id: string; company: string; contact: string; email: string; value: number; status: LeadStatus; source: string; notes: string[]; timeline: string[]; createdAt: string; }
export interface Task { id: string; title: string; description: string; assignee: string; priority: Priority; status: TaskStatus; dueDate: string; comments: string[]; attachments: string[]; }
export interface AttendanceRecord { id: string; date: string; clockIn: string; clockOut?: string; hours: number; }
export interface NotificationItem { id: string; title: string; body: string; read: boolean; createdAt: string; }
export interface ChatMessage { id: string; role: 'user' | 'assistant'; content: string; createdAt: string; }
