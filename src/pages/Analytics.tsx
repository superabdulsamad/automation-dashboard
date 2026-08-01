import { ConversionChart, ProductivityChart } from '../components/Charts';
import { Page } from '../components/Layout';

export default function Analytics() { return <Page><section className="grid gap-6 xl:grid-cols-2"><div className="card"><h2 className="text-xl font-bold">Task completion</h2><ProductivityChart /></div><div className="card"><h2 className="text-xl font-bold">Lead conversion & AI usage</h2><ConversionChart /></div></section><section className="grid gap-4 md:grid-cols-4">{['Productivity 91%','Lead conversion 34%','Attendance 98%','AI savings 42h'].map((metric)=><div className="card" key={metric}><p className="text-2xl font-bold">{metric}</p><p className="text-sm text-slate-500">Updated in realtime from Firestore-ready collections.</p></div>)}</section></Page>; }
