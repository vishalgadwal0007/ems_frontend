
import { ArrowRight } from "lucide-react";

function WelcomeBanner({ onEmployeesClick }) {
    return (
        <>
            <style>{`
        .welcome-banner{min-height:136px;border-radius:17px;padding:22px 35px;color:white;display:flex;align-items:center;justify-content:space-between;overflow:hidden;background:linear-gradient(105deg,#1029ad 0%,#0878e9 58%,#9b3ce9 100%);box-shadow:0 5px 15px #2545a522}
        .welcome-content h1{font-size:32px;font-weight:750;margin:0 0 5px}
        .welcome-content p{margin:0 0 12px;font-size:16px}
        .welcome-button{border:0;border-radius:25px;background:#ffffff55;color:white;padding:7px 16px;font-weight:600}
        .welcome-art{font-size:70px}
        @media(max-width:700px){.welcome-banner{padding:20px}.welcome-content h1{font-size:23px}.welcome-art{display:none}}
      `}</style>

            <section className="welcome-banner">
                <div className="welcome-content">
                    <h1>👋 Welcome Back, Vishal!</h1>
                    <p>Manage your employees easily and efficiently.</p>
                    <button className="welcome-button" onClick={onEmployeesClick}>
                        Go to Employees <ArrowRight size={16} />
                    </button>
                </div>
                <div className="welcome-art">💻</div>
            </section>
        </>
    );
}

export default WelcomeBanner;
