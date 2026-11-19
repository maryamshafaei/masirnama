import TablePage from "@/components/TablePage";

export default function Page() {
  return <TablePage title="Progress Reports" description="Demo reports. Analysis supports teachers and never decides a student's future alone." columns={["Student","Period","Strength","Needs improvement","Status"]} rows={[["Sample Student 1","Quarter 1","Algebra","Lab reports","Reviewed"],["Sample Student 3","Quarter 1","Reading","Geometry proofs","Awaiting review"],["Sample Student 4","Quarter 1","Science","Time management","Awaiting review"]]} />;
}
