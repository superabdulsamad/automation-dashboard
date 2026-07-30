import type { AttendanceRecord, Lead, NotificationItem, Task } from '../types';

export const leads: Lead[] = [
  { id: 'lead-1', company: 'Northstar Labs', contact: 'Ava Patel', email: 'ava@northstar.io', value: 48000, status: 'Qualified', source: 'Website', notes: ['Needs workflow automation'], timeline: ['Demo booked', 'Discovery completed'], createdAt: '2026-07-02' },
  { id: 'lead-2', company: 'BrightOps', contact: 'Mason Kim', email: 'mason@brightops.co', value: 82000, status: 'Proposal', source: 'Referral', notes: ['Enterprise analytics'], timeline: ['Proposal sent'], createdAt: '2026-07-08' },
  { id: 'lead-3', company: 'Atlas Retail', contact: 'Sofia Rivera', email: 'sofia@atlasretail.com', value: 24000, status: 'New', source: 'LinkedIn', notes: ['Interested in AI assistant'], timeline: ['Imported from campaign'], createdAt: '2026-07-13' }
];
export const tasks: Task[] = [
  { id: 'task-1', title: 'Prepare Q3 automation roadmap', description: 'Prioritize CRM and attendance workflows.', assignee: 'Olivia', priority: 'High', status: 'Todo', dueDate: '2026-08-04', comments: ['Use analytics trends'], attachments: [] },
  { id: 'task-2', title: 'Review BrightOps proposal', description: 'Finalize pricing and legal terms.', assignee: 'Noah', priority: 'Medium', status: 'In Progress', dueDate: '2026-08-01', comments: ['Finance approved discount'], attachments: ['proposal.pdf'] },
  { id: 'task-3', title: 'Publish assistant prompt library', description: 'Add reusable sales, ops, and HR prompts.', assignee: 'Emma', priority: 'Low', status: 'Completed', dueDate: '2026-07-29', comments: ['Ready for launch'], attachments: [] }
];
export const attendance: AttendanceRecord[] = [
  { id: 'att-1', date: '2026-07-28', clockIn: '09:03', clockOut: '17:34', hours: 8.5 },
  { id: 'att-2', date: '2026-07-29', clockIn: '08:54', clockOut: '17:12', hours: 8.3 }
];
export const notifications: NotificationItem[] = [
  { id: 'n1', title: 'Lead updated', body: 'BrightOps moved to proposal.', read: false, createdAt: '2026-07-29' },
  { id: 'n2', title: 'Task due soon', body: 'Q3 roadmap is due next week.', read: false, createdAt: '2026-07-30' }
];
