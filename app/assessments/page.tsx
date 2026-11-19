import TablePage from "@/components/TablePage";

export default function Page() {
  return <TablePage title="Assessments" description="Type, difficulty and subject matter, not only the score." columns={["Assessment","Type","Subject","Difficulty","Average score"]} rows={[["Unit 3 Quiz","Quiz","Math 7","Medium","86%"],["Essay Draft","Project","English 8","Medium","78%"],["Lab Practical","Practical","Science 9","Hard","91%"],["Midterm","Exam","History 9","Hard","74%"]]} />;
}
