
import { useState } from "react";
import { UserPlus, ArrowLeft } from "lucide-react";
import { addEmployee } from "../services/EmployeesServices";

function EmployeeForm({ onBack, onSuccess }) {
    const [employee, setEmployee] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = e => {
        setEmployee({ ...employee, [e.target.name]: e.target.value });
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setLoading(true);

        try {
            await addEmployee({
                ...employee,
                salary: Number(employee.salary)
            });
            alert("Employee added successfully!");
            onSuccess();
        } catch (error) {
            console.error(error);
            alert("Unable to add employee. Please check your details.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <style>{`
        .form-card{background:white;padding:28px;border-radius:17px;box-shadow:0 4px 15px #17234b0d;max-width:850px}
        .form-heading{font-size:23px;font-weight:750;color:#172044;margin-bottom:22px}
        .employee-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
        .employee-form-field label{display:block;font-size:13px;font-weight:650;margin-bottom:7px;color:#303957}
        .employee-form-field input{width:100%;height:43px;border:1px solid #dfe3ef;border-radius:9px;padding:0 12px;outline:none}
        .employee-form-field input:focus{border-color:#6550e9;box-shadow:0 0 0 3px #6550e91a}
        .form-actions{display:flex;gap:12px;margin-top:24px}
        .form-save{background:linear-gradient(100deg,#6046ed,#4434dc);color:white;border:0;border-radius:9px;padding:11px 20px}
        .form-back{background:#edf0f7;color:#29324e;border:0;border-radius:9px;padding:11px 20px}
        @media(max-width:600px){.employee-form-grid{grid-template-columns:1fr}}
      `}</style>

            <section className="form-card">
                <h2 className="form-heading"><UserPlus size={24} /> Add New Employee</h2>

                <form onSubmit={handleSubmit}>
                    <div className="employee-form-grid">
                        {[
                            ["firstName", "First Name", "text"],
                            ["lastName", "Last Name", "text"],
                            ["email", "Email Address", "email"],
                            ["phone", "Phone Number", "tel"],
                            ["department", "Department", "text"],
                            ["designation", "Designation", "text"],
                            ["salary", "Salary", "number"]
                        ].map(([name, label, type]) => (
                            <div className="employee-form-field" key={name}>
                                <label>{label}</label>
                                <input
                                    name={name}
                                    type={type}
                                    value={employee[name]}
                                    onChange={handleChange}
                                    required
                                    min={type === "number" ? "0" : undefined}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="form-actions">
                        <button className="form-save" type="submit" disabled={loading}>
                            {loading ? "Saving..." : "Save Employee"}
                        </button>
                        <button className="form-back" type="button" onClick={onBack}>
                            <ArrowLeft size={15} /> Back
                        </button>
                    </div>
                </form>
            </section>
        </>
    );
}

export default EmployeeForm;
