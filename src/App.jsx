
import { useState, useEffect, useCallback } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import AddEmployee from "./pages/AddEmployee";

import { getAllEmployees } from "./services/EmployeesServices";

function App() {
  const [page, setPage] = useState("Dashboard");
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const loadEmployees = useCallback(async () => {
    try {
      const response = await getAllEmployees();
      setEmployees(response.data);
    } catch (error) {
      console.error("Error loading employees:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  const handleSuccess = () => {
    loadEmployees();
    setPage("Dashboard");
  };

  return (
    <>
      <style>{`
        *{box-sizing:border-box}
        body{margin:0;font-family:Arial,Helvetica,sans-serif;background:#f5f6ff}
        .app-layout{display:flex;min-height:100vh}
        .app-main{flex:1;min-width:0}
        .loading-screen{padding:50px;text-align:center;color:#25305b}
      `}</style>

      <div className="app-layout">
        <Sidebar page={page} setPage={setPage} />

        <div className="app-main">
          <Navbar search={search} setSearch={setSearch} />

          {loading ? (
            <div className="loading-screen">Loading employees...</div>
          ) : page === "Add Employee" ? (
            <AddEmployee
              onBack={() => setPage("Dashboard")}
              onSuccess={handleSuccess}
            />
          ) : (
            <Dashboard
              employees={employees}
              onRefresh={loadEmployees}
              onAdd={() => setPage("Add Employee")}
              search={search}
            />
          )}
        </div>
      </div>
    </>
  );
}

export default App;
