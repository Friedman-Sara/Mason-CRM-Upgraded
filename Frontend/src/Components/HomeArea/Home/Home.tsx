import React, { useEffect, useMemo, useState } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import {
    People,
    Business,
    TrendingUp,
    PersonAdd,
    AttachMoney,
    Assignment,
    ArrowUpward,
    ArrowDownward
} from "@mui/icons-material";
import appConfig from "../../../Utils/Config";
import { authStore } from "../../../Redux/AuthState";
import customersService from "../../../Services/CustomersService";
import suppliersService from "../../../Services/SuppliersService";

type DashboardStats = {
    totalCustomers: number;
    activeCustomers: number;
    suppliers: number;
    openBalance: number;
};

function Home(): JSX.Element {
    const navigate = useNavigate();
    const [userName, setUserName] = useState("");
    const [dashboardStats, setDashboardStats] = useState<DashboardStats>({
        totalCustomers: 0,
        activeCustomers: 0,
        suppliers: 0,
        openBalance: 0
    });
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    const currencyFormatter = useMemo(() => new Intl.NumberFormat("he-IL", {
        style: "currency",
        currency: "ILS",
        maximumFractionDigits: 0
    }), []);

    const numberFormatter = useMemo(() => new Intl.NumberFormat("he-IL"), []);

    useEffect(() => {
        const user = authStore.getState().user;

        if (!user) {
            setIsLoading(false);
            return;
        }

        setUserName(user.userName);
        loadDashboardData(user.userId);
    }, []);

    const loadDashboardData = async (userId: number) => {
        try {
            setIsLoading(true);
            setLoadError("");

            const [customersResult, activeCustomersResult, suppliersResult, yearlyBalance] = await Promise.all([
                customersService.getAllCustomers(userId, "", 0, 1),
                customersService.getAllCustomers(userId, "", 0, 500),
                suppliersService.getAllSuppliers("", 0, 1),
                customersService.fetchBalancePerYear(userId)
            ]);

            setDashboardStats({
                totalCustomers: customersResult.count,
                activeCustomers: activeCustomersResult.customers.filter(customer => customer.customerStatus === 1).length,
                suppliers: suppliersResult.count,
                openBalance: yearlyBalance.values[yearlyBalance.values.length - 1] ?? 0
            });
        } catch (error: any) {
            setLoadError("לא הצלחנו לטעון את נתוני הדשבורד כרגע");
        } finally {
            setIsLoading(false);
        }
    };

    const stats = [
        {
            title: 'סה"כ לקוחות',
            value: numberFormatter.format(dashboardStats.totalCustomers),
            change: "מעודכן עכשיו",
            isPositive: true,
            icon: <People />,
            color: "#135A49"
        },
        {
            title: "לקוחות פעילים",
            value: numberFormatter.format(dashboardStats.activeCustomers),
            change: `${numberFormatter.format(Math.max(dashboardStats.totalCustomers - dashboardStats.activeCustomers, 0))} בהמתנה`,
            isPositive: true,
            icon: <TrendingUp />,
            color: "#1F8A5F"
        },
        {
            title: "ספקים",
            value: numberFormatter.format(dashboardStats.suppliers),
            change: "ברשימת הספקים",
            isPositive: true,
            icon: <Business />,
            color: "#B6892F"
        },
        {
            title: "יתרה מצטברת",
            value: currencyFormatter.format(dashboardStats.openBalance),
            change: "לפי הדוח השנתי",
            isPositive: dashboardStats.openBalance >= 0,
            icon: <AttachMoney />,
            color: "#0A332C"
        }
    ];

    const quickActions = [
        {
            title: "לקוח חדש",
            description: "הוספת לקוח למערכת",
            icon: <PersonAdd />,
            route: appConfig.routes.customerNew,
            color: "#135A49"
        },
        {
            title: "ניהול לקוחות",
            description: "צפייה ועריכת לקוחות",
            icon: <People />,
            route: appConfig.routes.customers,
            color: "#1F8A5F"
        },
        {
            title: "ניהול ספקים",
            description: "ספקים וחובות במקום אחד",
            icon: <Business />,
            route: appConfig.routes.suppliers,
            color: "#B6892F"
        },
        {
            title: "דוחות",
            description: "מעקב כספי ויתרות",
            icon: <Assignment />,
            route: appConfig.routes.balanceReport,
            color: "#0A332C"
        }
    ];

    return (
        <div className="Home">
            <div className="dashboard-header">
                <div className="welcome-section">
                    <h1>שלום, {userName}</h1>
                    <p>סיכום מהיר של הפעילות שלך במערכת</p>
                </div>
                <div className="header-actions">
                    <button className="btn-primary" onClick={() => navigate(appConfig.routes.customerNew)}>
                        <PersonAdd /> לקוח חדש
                    </button>
                </div>
            </div>

            {loadError && <div className="dashboard-alert">{loadError}</div>}

            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card">
                        <div className="stat-icon" style={{ backgroundColor: `${stat.color}15` }}>
                            {React.cloneElement(stat.icon, { style: { color: stat.color } })}
                        </div>
                        <div className="stat-content">
                            <p className="stat-title">{stat.title}</p>
                            <h3 className="stat-value">{isLoading ? "..." : stat.value}</h3>
                            <div className={`stat-change ${stat.isPositive ? "positive" : "negative"}`}>
                                {stat.isPositive ? <ArrowUpward /> : <ArrowDownward />}
                                <span>{isLoading ? "טוען נתונים" : stat.change}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="section-header">
                <h2>פעולות מהירות</h2>
                <p>גישה קצרה לפעולות השימושיות ביותר</p>
            </div>

            <div className="actions-grid">
                {quickActions.map((action, index) => (
                    <div
                        key={index}
                        className="action-card"
                        onClick={() => navigate(action.route)}
                    >
                        <div className="action-icon" style={{ backgroundColor: `${action.color}15` }}>
                            {React.cloneElement(action.icon, { style: { color: action.color, fontSize: 28 } })}
                        </div>
                        <h3>{action.title}</h3>
                        <p>{action.description}</p>
                    </div>
                ))}
            </div>

            <div className="section-header">
                <h2>פעילות אחרונה</h2>
                <p>עדכונים ושינויים אחרונים במערכת</p>
            </div>

            <div className="activity-section">
                <div className="activity-card">
                    <div className="activity-placeholder">
                        <Assignment style={{ fontSize: 48, color: "var(--gray-400)" }} />
                        <p>אין פעילות אחרונה להצגה</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
