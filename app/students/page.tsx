import TablePage from "@/components/TablePage";

export default function Page() {
  return <TablePage title="Students" description="Fake sample students for demonstration." columns={["ID","Name","Grade","GPA","Trend"]} rows={[["S-001","Sample Student 1",7,"3.4","Improving"],["S-002","Sample Student 2",7,"3.8","Steady"],["S-003","Sample Student 3",8,"2.9","Improving"],["S-004","Sample Student 4",8,"3.1","Declining"],["S-005","Sample Student 5",9,"3.6","Steady"]]} />;
}
