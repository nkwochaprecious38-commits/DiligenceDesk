'use client';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
export function UsageChart({ data }: { data: { day: string; credits: number }[] }) {
  if (!data.some((d) => d.credits > 0)) return <div className="grid h-56 place-items-center text-sm opacity-60">No AI usage yet this month.</div>;
  return (
    <div className="h-56 w-full"><ResponsiveContainer>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid stroke="#262220" vertical={false} />
        <XAxis dataKey="day" tick={{ fill: '#9a9a9a', fontSize: 11 }} tickLine={false} axisLine={{ stroke: '#262220' }} interval="preserveStartEnd" />
        <YAxis tick={{ fill: '#9a9a9a', fontSize: 11 }} tickLine={false} axisLine={false} allowDecimals={false} />
        <Tooltip cursor={{ fill: 'rgba(255,255,255,.05)' }} contentStyle={{ background: '#171717', border: '1px solid #333', borderRadius: 6, color: '#fff' }} />
        <Bar dataKey="credits" name="Credits" fill="#465BFF" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer></div>
  );
}
