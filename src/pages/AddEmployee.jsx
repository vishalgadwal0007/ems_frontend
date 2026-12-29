
import EmployeeForm from "../components/EmployeeForm";

function AddEmployee({ onBack, onSuccess }) {
    return (
        <div style={{
            minHeight: "calc(100vh - 72px)",
            background: "#f5f6ff",
            padding: "25px"
        }}>
            <EmployeeForm
                onBack={onBack}
                onSuccess={onSuccess}
            />
        </div>
    );
}

export default AddEmployee;
