import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../app/store";
import { toggleStatus, setSearch, setDepartment } from "./employeeSlice";

function EmployeeList() {
  const { employees, search, department } = useSelector(
    (state: RootState) => state.employees,
  );
  const dispatch = useDispatch();

  // Filter employees based on search and department
  const filtered = employees.filter((emp) => {
    const matchesSearch = emp.name.toLowerCase().includes(search.toLowerCase());
    const matchesDepartment =
      department === "All" || emp.department === department;
    return matchesSearch && matchesDepartment;
  });

  const departments = [
    "All",
    "Engineering",
    "Design",
    "Management",
    "HR",
    "Marketing",
  ];

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Employee Directory
      </h1>

      {/* Search and Filter */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          placeholder="Search by name..."
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <select
          value={department}
          onChange={(e) => dispatch(setDepartment(e.target.value))}
          className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {/* Employee Count */}
      <p className="text-sm text-gray-500 mb-4">
        Showing {filtered.length} of {employees.length} employees
      </p>

      {/* Employee Cards */}
      <div className="grid grid-cols-1 gap-4">
        {filtered.length === 0 ? (
          <p className="text-center text-gray-400 text-sm py-10">
            No employees found!
          </p>
        ) : (
          filtered.map((emp) => (
            <div
              key={emp.id}
              className="flex items-center justify-between bg-white px-6 py-4 rounded-xl shadow-sm border border-gray-200"
            >
              {/* Left — Employee Info */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                  {emp.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {emp.name}
                  </p>
                  <p className="text-xs text-gray-500">{emp.position}</p>
                  <p className="text-xs text-gray-400">{emp.department}</p>
                </div>
              </div>

              {/* Right — Status + Button */}
              <div className="flex items-center gap-3">
                <span
                  className={`text-xs px-3 py-1 rounded-full font-medium ${
                    emp.status === "active"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-500"
                  }`}
                >
                  {emp.status === "active" ? "Active" : "Inactive"}
                </span>
                <button
                  onClick={() => dispatch(toggleStatus(emp.id))}
                  className={`text-xs px-3 py-1 rounded-lg text-white ${
                    emp.status === "active"
                      ? "bg-red-400 hover:bg-red-500"
                      : "bg-green-400 hover:bg-green-500"
                  }`}
                >
                  {emp.status === "active" ? "Deactivate" : "Activate"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default EmployeeList;
