
import axios from "axios";

const API_URL = axios.create({
    baseURL: "http://localhost:8080/api"
});

// Get all employees
export const getAllEmployees = () => {
    return API_URL.get("/employees");
};

// Add employee
export const addEmployee = (employee) => {
    return API_URL.post("/employees", employee);
};

// Get employee by ID
export const getEmployeeById = (id) => {
    return API_URL.get(`/employees/${id}`);
};

// Update employee
export const updateEmployee = (id, employee) => {
    return API_URL.put(`/employees/${id}`, employee);
};

// Delete employee
export const deleteEmployee = (id) => {
    return API_URL.delete(`/employees/${id}`);
};
