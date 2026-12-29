
import WelcomeBanner from "../components/WelcomeBanner";
import StatsCards from "../components/StatsCards";
import EmployeeOverview from "../components/EmployeeOverview";
import MonthlyGrowth from "../components/MonthlyGrowth";
import EmployeeList from "../components/EmployeeList";

function Dashboard({ employees, onRefresh, onAdd, search }) {
    return (
        <>
            <style>{`
        .dashboard-content{padding:14px 22px 25px;background:#f5f6ff;min-height:calc(100vh - 72px);display:flex;flex-direction:column;gap:14px}
        .analytics-grid{display:grid;grid-template-columns:1fr 1.25fr;gap:14px}
        .achievement-card{background:linear-gradient(140deg,#1834c6,#087fe9,#6728db);border-radius:17px;min-height:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:white;padding:20px}
        .achievement-card h2{font-size:36px;margin:5px 0;font-weight:800}
        .achievement-card p{margin:0}
        .achievement-card hr{width:85%;border-color:#ffffff70}
        @media(max-width:1100px){.analytics-grid{grid-template-columns:1fr 1fr}.achievement-card{grid-column:1/-1;min-height:150px}}
        @media(max-width:700px){.dashboard-content{padding:12px}.analytics-grid{grid-template-columns:1fr}}
      `}</style>

            <main className="dashboard-content">
                <WelcomeBanner onEmployeesClick={onAdd} />

                <StatsCards employees={employees} />

                <div className="analytics-grid">
                    <EmployeeOverview employees={employees} />
                    <MonthlyGrowth />

                    <div className="achievement-card">
                        <div style={{ fontSize: 42 }}>🏆</div>
                        <h2>{employees.length}+</h2>
                        <p>Employees in our team</p>
                        <hr />
                        <strong>"Together we achieve more!"</strong>
                    </div>
                </div>

                <EmployeeList
                    employees={employees}
                    onRefresh={onRefresh}
                    onAdd={onAdd}
                    globalSearch={search}
                />
            </main>
        </>
    );
}

export default Dashboard;
