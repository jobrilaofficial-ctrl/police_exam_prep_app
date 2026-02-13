const controls = [
  'View users',
  'View total revenue',
  'View commission payouts',
  'Adjust referral percentage',
  'Adjust referral depth',
  'Manage plans',
  'Approve withdrawals',
  'Broadcast notifications',
  'View referral tree graph'
];

export default function AdminDashboard() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <section className="grid md:grid-cols-3 gap-4">
        {controls.map((control) => (
          <article key={control} className="glow-card p-5">{control}</article>
        ))}
      </section>
    </main>
  );
}
