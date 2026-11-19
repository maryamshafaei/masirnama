import TablePage from "@/components/TablePage";

export default function Page() {
  return <TablePage title="Schools" description="Public, Private and Charter schools. Full access starts after verification." columns={["School","Type","Status","Students"]} rows={[["Demo Public School","Public","Active",480],["Demo Private Academy","Private","Provisionally Active",210],["Demo Charter School","Charter","Pending",0]]} />;
}
