import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import AuthMenu from "../../AuthArea/AuthMenu/AuthMenu";
import Logo from "../Logo/Logo";
import "./Header.css";
import { Notifications, Search, Menu as MenuIcon } from "@mui/icons-material";
import { Badge, IconButton, InputBase } from "@mui/material";
import { authStore } from "../../../Redux/AuthState";
import appConfig from "../../../Utils/Config";

function Header(): JSX.Element {
    const [user, setUser] = useState(authStore.getState().user);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        const unsubscribe = authStore.subscribe(() => {
            setUser(authStore.getState().user);
        });
        return unsubscribe;
    }, []);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
        document.dispatchEvent(new CustomEvent('toggleSidebar'));
    };

    return (
        <div className="Header">
            <div className="header-container">
                <div className="header-right">
                    {user && (
                        <IconButton
                            className="menu-toggle"
                            onClick={toggleSidebar}
                            sx={{ color: 'var(--gray-700)' }}
                        >
                            <MenuIcon />
                        </IconButton>
                    )}
                    <Logo />
                </div>

                {user && (
                    <div className="header-center">
                        <div className="search-bar">
                            <Search sx={{ color: 'var(--gray-400)', fontSize: 20 }} />
                            <InputBase
                                placeholder="חיפוש לקוחות, ספקים..."
                                className="search-input"
                            />
                        </div>
                    </div>
                )}

                <div className="header-left">
                    {user && (
                        <div className="header-actions">
                            <IconButton sx={{ color: 'var(--gray-700)' }}>
                                <Badge badgeContent={3} color="error">
                                    <Notifications />
                                </Badge>
                            </IconButton>
                        </div>
                    )}
                    <AuthMenu />
                </div>
            </div>
        </div>
    );
}

export default Header;
