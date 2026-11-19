import TablePage from "@/components/TablePage";

export default function Page() {
  return <TablePage title="Academic Records" description="Demo records by period. Real entries will need human review before saving." columns={["Student","Year","Period","Subject","Grade"]} rows={[["Sample Student 1","2026-27","Quarter 1","Math 7","B+"],["Sample Student 1","2026-27","Quarter 1","English 7","A-"],["Sample Student 3","2026-27","Quarter 1","Science 8","B"],["Sample Student 5","2026-27","Quarter 1","History 9","A"]]} />;
}
