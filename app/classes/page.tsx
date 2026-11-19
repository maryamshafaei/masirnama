import TablePage from "@/components/TablePage";

export default function Page() {
  return <TablePage title="Classes" description="Demo classes and teachers." columns={["Class","Teacher","Grade level","Students"]} rows={[["Math 7 - Period 1","Teacher A",7,24],["English 8 - Period 3","Teacher B",8,26],["Science 9 - Period 2","Teacher C",9,22]]} />;
}
