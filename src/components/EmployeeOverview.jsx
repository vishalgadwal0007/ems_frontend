
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

function EmployeeOverview({ employees }) {
    const counts = employees.reduce((result, employee) => {
        const department = employee.department || "Other";
        result[department] = (result[department] || 0) + 1;
        return result;
    }, {});

    const data = Object.entries(counts).map(([name, value]) => ({ name, value }));
    const colors = ["#2878ed", "#8b45e9", "#26b99a", "#f58a4b", "#16bce0", "#e3b341"];

    return (
        <>
            <style>{`
        .overview-card{background:white;border-radius:16px;padding:18px 20px;min-height:230px;box-shadow:0 4px 15px #17234b0d}
        .chart-heading{font-size:19px;font-weight:700;color:#182044;margin:0 0 12px}
        .overview-content{display:flex;align-items:center;gap:10px;height:170px}
        .overview-chart{width:55%;height:170px;position:relative}
        .overview-total{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;pointer-events:none}
        .overview-total strong{font-size:27px;color:#111a3b}
        .overview-total span{font-size:13px}
        .department-legend{flex:1;display:flex;flex-direction:column;gap:9px}
        .legend-row{display:flex;align-items:center;gap:8px;font-size:13px;color:#202746}
        .legend-dot{width:11px;height:11px;border-radius:50%;flex-shrink:0}
      `}</style>

            <section className="overview-card">
                <h3 className="chart-heading">📊 Employee Overview</h3>
                <div className="overview-content">
                    <div className="overview-chart">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={data} dataKey="value" innerRadius="58%" outerRadius="85%" paddingAngle={2}>
                                    {data.map((entry, index) => (
                                        <Cell key={entry.name} fill={colors[index % colors.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="overview-total">
                            <strong>{employees.length}</strong>
                            <span>Total</span>
                        </div>
                    </div>
                    <div className="department-legend">
                        {data.map((item, index) => (
                            <div className="legend-row" key={item.name}>
                                <span className="legend-dot" style={{ background: colors[index % colors.length] }} />
                                {item.name} <strong>{item.value}</strong>
                            </div>
                        ))}
                        {data.length === 0 && <span>No employee data</span>}
                    </div>
                </div>
            </section>
        </>
    );
}

export default EmployeeOverview;
