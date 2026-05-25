import React, { useEffect, useState } from 'react';
import "./Home.css";
import { useNavigate } from 'react-router-dom';
import {
    People,
    Business,
    TrendingUp,
    PersonAdd,
    AttachMoney,
    Assignment,
    ArrowUpward,
    ArrowDownward
} from '@mui/icons-material';
import appConfig from "../../../Utils/Config";
import { authStore } from "../../../Redux/AuthState";

function Home(): JSX.Element {
    const navigate = useNavigate();
    const [userName, setUserName] = useState('');

    useEffect(() => {
        const user = authStore.getState().user;
        if (user) {
            setUserName(user.userName);
        }
    }, []);

    const stats = [
        {
            title: 'סך הכל לקוחות',
            value: '248',
            change: '+12.5%',
            isPositive: true,
            icon: <People />,
            color: '#2563eb'
        },
        {
            title: 'לקוחות פעילים',
            value: '187',
            change: '+8.2%',
            isPositive: true,
            icon: <TrendingUp />,
            color: '#10b981'
        },
        {
            title: 'ספקים',
            value: '64',
            change: '+3.1%',
            isPositive: true,
            icon: <Business />,
            color: '#f59e0b'
        },
        {
            title: 'יתרות פתוחות',
            value: '₪45,230',
            change: '-5.4%',
            isPositive: false,
            icon: <AttachMoney />,
            color: '#8b5cf6'
        }
    ];

    const quickActions = [
        {
            title: 'לקוח חדש',
            description: 'הוספת לקוח למערכת',
            icon: <PersonAdd />,
            route: appConfig.routes.customerNew,
            color: '#2563eb'
        },
        {
            title: 'ניהול לקוחות',
            description: 'צפייה ועריכת לקוחות',
            icon: <People />,
            route: appConfig.routes.customers,
            color: '#10b981'
        },
        {
            title: 'ניהול ספקים',
            description: 'ניהול ספקים וחובות',
            icon: <Business />,
            route: appConfig.routes.suppliers,
            color: '#f59e0b'
        },
        {
            title: 'דוחות',
            description: 'דוחות כספיים ויתרות',
            icon: <Assignment />,
            route: appConfig.routes.balanceReport,
            color: '#8b5cf6'
        }
    ];

    return (
        <div className="Home">
            {/* Welcome Section */}
            <div className="dashboard-header">
                <div className="welcome-section">
                    <h1>שלום, {userName}</h1>
                    <p>הנה סיכום הפעילות שלך היום</p>
                </div>
                <div className="header-actions">
                    <button className="btn-primary" onClick={() => navigate(appConfig.routes.customerNew)}>
                        <PersonAdd /> לקוח חדש
                    </button>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card">
                        <div className="stat-icon" style={{ backgroundColor: `${stat.color}15` }}>
                            {React.cloneElement(stat.icon, { style: { color: stat.color } })}
                        </div>
                        <div className="stat-content">
                            <p className="stat-title">{stat.title}</p>
                            <h3 className="stat-value">{stat.value}</h3>
                            <div className={`stat-change ${stat.isPositive ? 'positive' : 'negative'}`}>
                                {stat.isPositive ? <ArrowUpward /> : <ArrowDownward />}
                                <span>{stat.change}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="section-header">
                <h2>פעולות מהירות</h2>
                <p>גישה מהירה לפעולות נפוצות במערכת</p>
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

            {/* Recent Activity Section */}
            <div className="section-header">
                <h2>פעילות אחרונה</h2>
                <p>עדכונים ושינויים אחרונים במערכת</p>
            </div>

            <div className="activity-section">
                <div className="activity-card">
                    <div className="activity-placeholder">
                        <Assignment style={{ fontSize: 48, color: 'var(--gray-400)' }} />
                        <p>אין פעילות אחרונה</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;