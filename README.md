# Employee Directory App

A mini internal tool built as a hands-on practice project to learn React 19, Redux Toolkit, TypeScript, and Tailwind CSS. Features real-time search, department filtering, and employee status management.

---

## Tech Stack

| Tool          | Version |
| ------------- | ------- |
| React         | 19      |
| Vite          | Latest  |
| TypeScript    | Yes     |
| Redux Toolkit | Latest  |
| React-Redux   | Latest  |
| Tailwind CSS  | v4      |

---

## Features

- View all employees in a clean card layout
- Real-time search by employee name
- Filter employees by department
- Toggle employee status between Active and Inactive
- Dynamic status badge (green for active, red for inactive)
- Employee count updates based on filtered results
- Empty state message when no employees match the filter

---

## Project Structure

```
src/
├── app/
│   └── store.ts                  # Redux store setup
├── features/
│   └── employees/
│       ├── employeeSlice.ts      # Redux slice (actions + reducers)
│       └── EmployeeList.tsx      # Employee UI component
├── App.tsx                       # Root component
├── main.tsx                      # Entry point with Redux Provider
└── index.css                     # Tailwind CSS import
```

---

## Getting Started

### Prerequisites

- Node.js installed
- npm or yarn

### Installation

Clone the repository and install dependencies:

```bash
git clone <your-repo-url>
cd employee-directory
npm install
```

### Run the development server

```bash
npm run dev
```

Open your browser and go to `http://localhost:5173`

---

## Redux Setup

### employeeSlice.ts

The slice manages an array of employee objects along with UI state for search and department filter.

```typescript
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
```

**Actions:**

| Action          | Payload       | What it does                             |
| --------------- | ------------- | ---------------------------------------- |
| `toggleStatus`  | `number` (id) | Flips status between active and inactive |
| `setSearch`     | `string`      | Updates the search keyword in state      |
| `setDepartment` | `string`      | Updates the selected department filter   |

### store.ts

Configured using `configureStore` from Redux Toolkit. Exports `RootState` and `AppDispatch` types for TypeScript support.

### main.tsx

The app is wrapped with the Redux `Provider` so all components can access the store.

---

## Key Concepts Learned

- How to use **union types** in TypeScript `"active" | "inactive"`
- How to store **UI state** (search, filter) in Redux alongside data
- How to filter a list with **multiple conditions** simultaneously
- How to **destructure multiple values** from `useSelector`
- How to apply **dynamic badge colors** based on status
- How to generate a simple **avatar** from the first letter of a name
- How to use a **dropdown filter** with `<select>` in React
- How to implement **real-time search** with `.includes()`

---

## Departments

The app includes employees from the following departments:

- Engineering
- Design
- Management
- HR
- Marketing

---

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |

---

## Notes

- Search and department filter are stored in Redux state — not local useState
- Filtering logic is handled inside the component using derived state from Redux
- TypeScript strict mode is enabled — always use import type when importing types
- Tailwind CSS v4 setup uses @tailwindcss/vite plugin

---

_Built as Task 4 of a self-guided frontend learning challenge — React 19 + Redux Toolkit + TypeScript + Tailwind CSS_
