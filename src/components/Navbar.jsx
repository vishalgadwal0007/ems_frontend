
import { Search, Bell } from "lucide-react";

function Navbar() {
    return (
        <>
            <style>{`
                .top-navbar {
                    height: 72px;
                    background: #ffffff;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0 35px;
                    border-bottom: 1px solid #e9eaf3;
                }

                .navbar-search {
                    width: 500px;
                    height: 45px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 0 16px;
                    background: #f2f3fc;
                    border: 1px solid #e5e7f5;
                    border-radius: 25px;
                }

                .navbar-search input {
                    border: none;
                    outline: none;
                    background: transparent;
                    width: 100%;
                    color: #20264b;
                    font-size: 14px;
                }

                .navbar-right {
                    display: flex;
                    align-items: center;
                    gap: 25px;
                }

                .notification-btn {
                    position: relative;
                    width: 44px;
                    height: 44px;
                    border-radius: 50%;
                    background: #f5f6fc;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #18234c;
                }

                .notification-count {
                    position: absolute;
                    top: -3px;
                    right: -3px;
                    background: #ed2450;
                    color: white;
                    border-radius: 50%;
                    width: 19px;
                    height: 19px;
                    font-size: 11px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .profile-info {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-weight: 600;
                    font-size: 14px;
                    color: #172044;
                }

                .profile-avatar {
                    width: 43px;
                    height: 43px;
                    border-radius: 50%;
                    background: #dce7ff;
                    color: #263f9b;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 700;
                    position: relative;
                }

                .profile-avatar::after {
                    content: "";
                    position: absolute;
                    width: 10px;
                    height: 10px;
                    background: #16c784;
                    border: 2px solid white;
                    border-radius: 50%;
                    right: 0;
                    bottom: 1px;
                }

                @media (max-width: 700px) {
                    .top-navbar {
                        padding: 0 12px;
                    }
                    .navbar-search {
                        width: 55%;
                    }
                    .profile-name {
                        display: none;
                    }
                }
            `}</style>

            <header className="top-navbar">

                <div className="navbar-search">
                    <Search size={21} color="#34416c" />
                    <input
                        type="text"
                        placeholder="Search employees... (Press /)"
                    />
                </div>

                <div className="navbar-right">

                    <div className="notification-btn">
                        <Bell size={22} />
                        <span className="notification-count">2</span>
                    </div>

                    <div className="profile-info">
                        <div className="profile-avatar">VC</div>
                        <span className="profile-name">
                            Vishal Choudhary
                        </span>
                    </div>

                </div>
            </header>
        </>
    );
}

export default Navbar;
