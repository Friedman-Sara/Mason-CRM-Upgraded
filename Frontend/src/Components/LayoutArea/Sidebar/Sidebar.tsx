import React, { useCallback, useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";
import appConfig from "../../../Utils/Config";
import stickyNotesService from "../../../Services/sticky_notes_service";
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
    const [notesCount, setNotesCount] = useState(0);

    const loadNotesCount = useCallback(async () => {
        try {
            const notes = await stickyNotesService.getAllStickyNotes();
            setNotesCount(notes.filter(note => !note.is_deleted).length);
        } catch (error) {
            setNotesCount(0);
        }
    }, []);

    useEffect(() => {
        const handleToggle = () => {
            setCollapsed(prev => !prev);
        };

        document.addEventListener('toggleSidebar', handleToggle);
        return () => document.removeEventListener('toggleSidebar', handleToggle);
    }, []);

    useEffect(() => {
        loadNotesCount();

        const handleNotesChanged = (event: Event) => {
            const customEvent = event as CustomEvent<{ count?: number }>;
            if (typeof customEvent.detail?.count === "number") {
                setNotesCount(customEvent.detail.count);
                return;
            }

            loadNotesCount();
        };

        window.addEventListener("stickyNotesChanged", handleNotesChanged);
        return () => window.removeEventListener("stickyNotesChanged", handleNotesChanged);
    }, [loadNotesCount]);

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
            badge: notesCount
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
                                {item.badge ? (
                                    <span className="sidebar-badge">{item.badge}</span>
                                ) : null}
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
