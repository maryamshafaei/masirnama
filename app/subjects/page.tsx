import TablePage from "@/components/TablePage";

export default function Page() {
  return <TablePage title="Subjects" description="Subjects, topics and standards, extensible per US state." columns={["Subject","Example topics","Standards"]} rows={[["Math","Algebra, Geometry, Ratios","State standards (demo)"],["English","Reading, Writing, Grammar","State standards (demo)"],["Science","Biology, Earth science","State standards (demo)"],["History","US history, Civics","State standards (demo)"]]} />;
}
