import EmployeeList from "./features/employees/EmployeeList";
const App = () => {
  return (
    <div className="min-h-screen bg-gray-500 flex item-center justify-center">
      <h1 className="text-3xl font-bold text-blue-600">
        {" "}
        <EmployeeList />
      </h1>
    </div>
  );
};
export default App;
