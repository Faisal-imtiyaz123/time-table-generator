
import NavbarComponent from "./components/navbar/Navbar";
import TableComponent from "./components/table/Table";


export default function App() {
  return (
    <div className="flex flex-col gap-4 p-4 h-screen">
    <NavbarComponent/>
    <TableComponent/>
    </div>
  );
}
