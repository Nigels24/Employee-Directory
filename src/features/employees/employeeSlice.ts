import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Employee {
  id: number;
  name: string;
  position: string;
  department: string;
  status: "active" | "inactive";
}

interface EmployeeState {
  employees: Employee[];
  search: string;
  department: string;
}

const initialState: EmployeeState = {
  employees: [
    {
      id: 1,
      name: "Alice Johnson",
      position: "Frontend Developer",
      department: "Engineering",
      status: "active",
    },
    {
      id: 2,
      name: "Bob Smith",
      position: "Backend Developer",
      department: "Engineering",
      status: "active",
    },
    {
      id: 3,
      name: "Carol White",
      position: "UI/UX Designer",
      department: "Design",
      status: "inactive",
    },
    {
      id: 4,
      name: "David Brown",
      position: "Project Manager",
      department: "Management",
      status: "active",
    },
    {
      id: 5,
      name: "Emma Davis",
      position: "HR Specialist",
      department: "HR",
      status: "active",
    },
    {
      id: 6,
      name: "Frank Miller",
      position: "Graphic Designer",
      department: "Design",
      status: "inactive",
    },
    {
      id: 7,
      name: "Grace Wilson",
      position: "DevOps Engineer",
      department: "Engineering",
      status: "active",
    },
    {
      id: 8,
      name: "Henry Moore",
      position: "Marketing Lead",
      department: "Marketing",
      status: "active",
    },
  ],

  search: "",
  department: "All",
};

const employeeSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {
    toggleStatus: (state, action: PayloadAction<number>) => {
      const employee = state.employees.find((e) => e.id === action.payload);
      if (employee) {
        employee.status = employee.status === "active" ? "inactive" : "active";
      }
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },

    setDepartment: (state, action: PayloadAction<string>) => {
      state.department = action.payload;
    },
  },
});

export const { toggleStatus, setSearch, setDepartment } = employeeSlice.actions;
export default employeeSlice.reducer;
