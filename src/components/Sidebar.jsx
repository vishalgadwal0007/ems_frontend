
import {
    Users, LayoutDashboard, UserPlus, Building2,
    Settings, ChartNoAxesCombined, Info, LogOut, Star
} from "lucide-react";

function Sidebar() {
    const items = [
        { name: "Dashboard", icon: LayoutDashboard },
        { name: "Employees", icon: Users },
        { name: "Add Employee", icon: UserPlus },
        { name: "Departments", icon: Building2 },
        { name: "Settings", icon: Settings },
        { name: "Reports", icon: ChartNoAxesCombined },
        { name: "About", icon: Info }
    ];

    return (
        <>
            <style>{`
                .sidebar {
                    width: 236px;
                    min-width: 236px;
                    min-height: 100vh;
                    background: linear-gradient(160deg,#101a4b,#08143d 65%,#29116f);
                    color: white;
                    padding: 22px 13px;
                    display: flex;
                    flex-direction: column;
                }
                .sidebar-logo {
                    text-align: center;
                    margin-bottom: 28px;
                }
                .sidebar-logo svg {
                    color: #19aaff;
                    fill: #168eea;
                }
                .sidebar-logo h1 {
                    font-size: 32px;
                    font-weight: 800;
                    margin: 0;
                }
                .sidebar-logo p {
                    font-size: 14px;
                    line-height: 1.3;
                }
                .sidebar-link {
                    display: flex;
                    align-items: center;
                    gap: 18px;
                    padding: 14px 17px;
                    color: white;
                    text-decoration: none;
                    border-radius: 14px;
                    margin-bottom: 7px;
                    font-size: 16px;
                }
                .sidebar-link:hover {
                    background: rgba(255,255,255,.12);
                    color: white;
                }
                .sidebar-link.active {
                    background: linear-gradient(100deg,#6650ff,#3435e9);
                }
                .sidebar-promo {
                    margin: auto 10px 20px;
                    padding: 20px 10px;
                    text-align: center;
                    border: 1px solid #414b91;
                    border-radius: 18px;
                    background: rgba(58,71,151,.2);
                }
                .sidebar-promo h4 {
                    font-size: 14px;
                    margin-top: 12px;
                }
                .sidebar-logout {
                    display: flex;
                    align-items: center;
                    gap: 18px;
                    padding: 15px 17px;
                    border-top: 1px solid #414b91;
                }
            `}</style>

            <aside className="sidebar">
                <div className="sidebar-logo">
                    <Users size={65} />
                    <h1>EMS</h1>
                    <p>Employee Management<br />System</p>
                </div>

                <nav>
                    {items.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <a href="#" key={item.name}
                                className={`sidebar-link ${index === 0 ? "active" : ""}`}>
                                <Icon size={23} />
                                <span>{item.name}</span>
                            </a>
                        );
                    })}
                </nav>

                <div className="sidebar-promo">
                    <Star size={30} fill="#FFD43B" color="#FFD43B" />
                    <h4>Build a Better<br />Workplace Together</h4>
                    <p>Grow your team together.</p>
                </div>

                <div className="sidebar-logout">
                    <LogOut size={23} />
                    <span>Logout</span>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
