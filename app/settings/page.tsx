import TablePage from "@/components/TablePage";

export default function Page() {
  return <TablePage title="Settings" description="School-level configuration (demo values)." columns={["Setting","Current value"]} rows={[["Grading method","Percentage"],["GPA rules","Configurable per school (demo: 4.0 scale)"],["Academic calendar","Semester with quarters"],["Data mode","Demo only (fake data)"]]} />;
}
