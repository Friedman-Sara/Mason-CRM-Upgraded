import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./Sidebar.css";
import appConfig from "../../../Utils/Config";
import {
    Dashboard,
    People,
    Business,
    Assessment,
    StickyNote2,
    Settings,
    ChevronLeft,
    ChevronRight
} from "@mui/icons-material";

function Sidebar(): JSX.Element {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleToggle = () => {
            setCollapsed(prev => !prev);
        };

        document.addEventListener('toggleSidebar', handleToggle);
        return () => document.removeEventListener('toggleSidebar', handleToggle);
    }, []);

    const menuItems = [
        {
            title: 'דשבורד',
            icon: <Dashboard />,
            route: appConfig.routes.dashboard,
            badge: null
        },
        {
            title: 'לקוחות',
            icon: <People />,
            route: appConfig.routes.customers,
            badge: null
        },
        {
            title: 'ספקים',
            icon: <Business />,
            route: appConfig.routes.suppliers,
            badge: null
        },
        {
            title: 'דוחות',
            icon: <Assessment />,
            route: appConfig.routes.balanceReport,
            badge: null
        },
        {
            title: 'תזכורות',
            icon: <StickyNote2 />,
            route: appConfig.routes.notes,
            badge: 5
        }
    ];

    return (
        <div className={`Sidebar ${collapsed ? 'collapsed' : ''}`}>
            <nav className="sidebar-nav">
                <ul className="sidebar-menu">
                    {menuItems.map((item, index) => (
                        <li key={index}>
                            <NavLink
                                to={item.route}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? 'active' : ''}`
                                }
                            >
                                <span className="sidebar-icon">{item.icon}</span>
                                <span className="sidebar-text">{item.title}</span>
                                {item.badge && (
                                    <span className="sidebar-badge">{item.badge}</span>
                                )}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                <div className="sidebar-footer">
                    <ul className="sidebar-menu">
                        <li>
                            <NavLink
                                to="/settings"
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? 'active' : ''}`
                                }
                            >
                                <span className="sidebar-icon"><Settings /></span>
                                <span className="sidebar-text">הגדרות</span>
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </nav>

            <button
                className="sidebar-toggle"
                onClick={() => setCollapsed(!collapsed)}
                aria-label="Toggle sidebar"
            >
                {collapsed ? <ChevronLeft /> : <ChevronRight />}
            </button>
        </div>
    );
}

export default Sidebar;
