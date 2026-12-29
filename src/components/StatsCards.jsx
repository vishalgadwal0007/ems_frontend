
import { Users, CheckCircle, PauseCircle, CalendarDays } from "lucide-react";

function StatsCards({ employees }) {
    const departments = new Set(employees.map(e => e.department).filter(Boolean)).size;

    const cards = [
        { title: "Total Employees", value: employees.length, change: "Total records", icon: Users, color: "#2477ed", bg: "#edf5ff" },
        { title: "Active Employees", value: employees.length, change: "All API records", icon: CheckCircle, color: "#19b981", bg: "#e9fbf4" },
        { title: "Departments", value: departments, change: "Departments", icon: PauseCircle, color: "#f39b24", bg: "#fff6e9" },
        { title: "Joined This Month", value: "—", change: "Date not available", icon: CalendarDays, color: "#8b42e8", bg: "#f5edff" }
    ];

    return (
        <>
            <style>{`
        .stats-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
        .stat-card{height:96px;border-radius:16px;padding:15px 18px;display:flex;align-items:center;gap:15px;border:1px solid #edf0f8;box-shadow:0 4px 12px #17234b0d}
        .stat-icon{width:62px;height:62px;min-width:62px;border-radius:50%;display:grid;place-items:center;color:white}
        .stat-card h4{font-size:14px;margin:0 0 5px;font-weight:650;color:#151b35}
        .stat-card strong{font-size:27px;color:#10172e}
        .stat-card small{display:block;color:#718096;font-size:11px}
        @media(max-width:1000px){.stats-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:520px){.stats-grid{grid-template-columns:1fr}}
      `}</style>

            <section className="stats-grid">
                {cards.map(card => {
                    const Icon = card.icon;
                    return (
                        <div className="stat-card" style={{ background: card.bg }} key={card.title}>
                            <div className="stat-icon" style={{ background: card.color }}>
                                <Icon size={29} />
                            </div>
                            <div>
                                <h4>{card.title}</h4>
                                <strong>{card.value}</strong>
                                <small>{card.change}</small>
                            </div>
                        </div>
                    );
                })}
            </section>
        </>
    );
}

export default StatsCards;
