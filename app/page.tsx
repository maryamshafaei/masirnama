const trend = [
  { m: "Sep", v: 72 },
  { m: "Oct", v: 75 },
  { m: "Nov", v: 74 },
  { m: "Dec", v: 79 },
  { m: "Jan", v: 82 },
  { m: "Feb", v: 85 },
];
const stats = [
  { label: "Students", value: "128" },
  { label: "Average grade", value: "81%" },
  { label: "Assessments this term", value: "14" },
  { label: "Reports awaiting review", value: "3" },
];
const strengths = ["Algebra problem solving", "Reading comprehension", "Class participation"];
const improve = ["Lab report writing", "Geometry proofs", "Time management on tests"];
const recent = [
  ["Unit 3 Quiz", "Math 7", "86%"],
  ["Essay Draft", "English 8", "78%"],
  ["Lab Practical", "Science 9", "91%"],
];

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-600">Academic progress at a glance (demo data).</p>
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border bg-white p-4">
            <p className="text-xs text-slate-500">{s.label}</p>
            <p className="mt-1 text-2xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-lg border bg-white p-4 lg:col-span-2">
          <h2 className="font-semibold">Average grade by month</h2>
          <div className="mt-4 flex h-44 items-end gap-3">
            {trend.map((t) => (
              <div key={t.m} className="flex flex-1 flex-col items-center justify-end gap-1">
                <span className="text-xs">{t.v}</span>
                <div className="w-full rounded-t bg-indigo-500" style={{ height: t.v * 1.4 + "px" }} />
              </div>
            ))}
          </div>
          <div className="mt-1 flex gap-3">
            {trend.map((t) => (
              <span key={t.m} className="flex-1 text-center text-xs text-slate-500">
                {t.m}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-lg border bg-white p-4">
          <h2 className="font-semibold">Strengths</h2>
          <ul className="mt-2 list-disc pl-5 text-sm">
            {strengths.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <h2 className="mt-4 font-semibold">Areas to improve</h2>
          <ul className="mt-2 list-disc pl-5 text-sm">
            {improve.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-6 rounded-lg border bg-white p-4">
        <h2 className="font-semibold">Recent assessments</h2>
        <ul className="mt-2 divide-y text-sm">
          {recent.map((r) => (
            <li key={r[0]} className="flex justify-between py-2">
              <span>
                {r[0]} <span className="text-slate-500">({r[1]})</span>
              </span>
              <span className="font-medium">{r[2]}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
