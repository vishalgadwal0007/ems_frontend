
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer
} from "recharts";

function MonthlyGrowth() {
    const data = [
        { month: "Jan", employees: 5 },
        { month: "Feb", employees: 8 },
        { month: "Mar", employees: 10 },
        { month: "Apr", employees: 13 },
        { month: "May", employees: 12 },
        { month: "Jun", employees: 17 }
    ];

    return (
        <>
            <style>{`
        .growth-card{background:white;border-radius:16px;padding:18px 20px;min-height:230px;box-shadow:0 4px 15px #17234b0d}
        .growth-chart{height:185px;width:100%}
        .growth-heading{font-size:19px;font-weight:700;color:#182044;margin:0 0 10px}
      `}</style>

            <section className="growth-card">
                <h3 className="growth-heading">📈 Monthly Growth</h3>
                <div className="growth-chart">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data} margin={{ top: 8, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid stroke="#e5e8f0" vertical />
                            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Line type="monotone" dataKey="employees" stroke="#1674ed" strokeWidth={3} dot={{ r: 5, fill: "#1674ed" }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </section>
        </>
    );
}

export default MonthlyGrowth;
