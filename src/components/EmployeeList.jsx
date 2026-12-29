
import { useState } from "react";
import { Users, Eye, Pencil, Trash2, Plus } from "lucide-react";
import { deleteEmployee } from "../services/EmployeesServices";

function EmployeeList({ employees, onRefresh, onAdd, globalSearch = "" }) {
    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("All Departments");

    const searchTerm = globalSearch || search;

    const departments = [
        ...new Set(employees.map(emp => emp.department).filter(Boolean))
    ];

    const filtered = employees.filter(emp => {
        const name = `${emp.firstName || ""} ${emp.lastName || ""}`.toLowerCase();

        const matchesSearch =
            name.includes(searchTerm.toLowerCase()) ||
            (emp.email || "").toLowerCase().includes(searchTerm.toLowerCase());

        const matchesDepartment =
            department === "All Departments" ||
            emp.department === department;

        return matchesSearch && matchesDepartment;
    });

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this employee?")) return;

        try {
            await deleteEmployee(id);
            onRefresh();
        } catch (error) {
            console.error(error);
            alert("Unable to delete employee.");
        }
    };

    return (
        <>
            <style>{`
                .employee-card {
                    background: white;
                    border-radius: 17px;
                    padding: 18px;
                    box-shadow: 0 4px 15px #17234b0d;
                    overflow: hidden;
                }

                .employee-toolbar {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 12px;
                    margin-bottom: 15px;
                }

                .employee-title {
                    font-size: 20px;
                    font-weight: 750;
                    color: #172044;
                }

                .employee-filters {
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                }

                .employee-search, .employee-select {
                    height: 39px;
                    border: 1px solid #e2e5f0;
                    border-radius: 22px;
                    padding: 0 13px;
                    background: white;
                    outline: none;
                    font-size: 12px;
                }

                .employee-add {
                    border: none;
                    border-radius: 22px;
                    background: linear-gradient(100deg,#6046ed,#4434dc);
                    color: white;
                    padding: 10px 16px;
                    font-size: 13px;
                    cursor: pointer;
                }

                .employee-table-wrap {
                    overflow-x: auto;
                }

                .employee-table {
                    width: 100%;
                    border-collapse: collapse;
                    white-space: nowrap;
                }

                .employee-table th {
                    background: #f0f1fa;
                    color: #182044;
                    font-size: 13px;
                    text-align: left;
                    padding: 12px;
                }

                .employee-table td {
                    padding: 11px 12px;
                    border-bottom: 1px solid #edf0f5;
                    font-size: 13px;
                    color: #242b45;
                }

                .department-tag {
                    padding: 5px 11px;
                    border-radius: 15px;
                    background: #e4efff;
                    color: #1766c4;
                    font-size: 12px;
                }

                .action-btn {
                    border: none;
                    border-radius: 8px;
                    color: white;
                    padding: 7px;
                    margin-right: 5px;
                    background: #1976e9;
                    cursor: pointer;
                }

                .action-delete {
                    background: #ed3850;
                }

                .employee-footer {
                    font-size: 12px;
                    padding-top: 15px;
                    color: #303a59;
                }
            `}</style>

            <section className="employee-card">

                <div className="employee-toolbar">
                    <h3 className="employee-title">
                        <Users size={21} color="#2477ed" />
                        Employee List
                    </h3>

                    <div className="employee-filters">
                        {!globalSearch && (
                            <input
                                className="employee-search"
                                placeholder="Search employees..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                        )}

                        <select
                            className="employee-select"
                            value={department}
                            onChange={e => setDepartment(e.target.value)}
                        >
                            <option>All Departments</option>
                            {departments.map(d => (
                                <option key={d}>{d}</option>
                            ))}
                        </select>

                        <button className="employee-add" onClick={onAdd}>
                            <Plus size={15} /> Add Employee
                        </button>
                    </div>
                </div>

                <div className="employee-table-wrap">
                    <table className="employee-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Department</th>
                                <th>Designation</th>
                                <th>Salary</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filtered.map(emp => (
                                <tr key={emp.id}>
                                    <td>{emp.id}</td>
                                    <td>{emp.firstName} {emp.lastName}</td>
                                    <td>{emp.email}</td>
                                    <td>{emp.phone}</td>
                                    <td>
                                        <span className="department-tag">
                                            {emp.department}
                                        </span>
                                    </td>
                                    <td>{emp.designation}</td>
                                    <td>{emp.salary}</td>
                                    <td>
                                        <button className="action-btn" title="View">
                                            <Eye size={14} />
                                        </button>

                                        <button className="action-btn" title="Edit">
                                            <Pencil size={14} />
                                        </button>

                                        <button
                                            className="action-btn action-delete"
                                            title="Delete"
                                            onClick={() => handleDelete(emp.id)}
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan="8" style={{ textAlign: "center", padding: 25 }}>
                                        No employees found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="employee-footer">
                    Showing {filtered.length} of {employees.length} employees
                </div>

            </section>
        </>
    );
}

export default EmployeeList;
