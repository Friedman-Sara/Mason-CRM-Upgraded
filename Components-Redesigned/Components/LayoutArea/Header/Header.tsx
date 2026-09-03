import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthMenu from "../../AuthArea/AuthMenu/AuthMenu";
import Logo from "../Logo/Logo";
import "./Header.css";
import { DarkMode, LightMode, Search, Menu as MenuIcon } from "@mui/icons-material";
import { IconButton, InputBase, Tooltip } from "@mui/material";
import { authStore } from "../../../Redux/AuthState";
import appConfig from "../../../Utils/Config";

function Header(): JSX.Element {
    const navigate = useNavigate();
    const [user, setUser] = useState(authStore.getState().user);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem("theme") === "dark");

    useEffect(() => {
        const unsubscribe = authStore.subscribe(() => {
            setUser(authStore.getState().user);
        });
        return unsubscribe;
    }, []);

    useEffect(() => {
        document.body.classList.toggle("dark-mode", isDarkMode);
        localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    }, [isDarkMode]);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
        document.dispatchEvent(new CustomEvent("toggleSidebar"));
    };

    const searchCustomers = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const trimmedSearch = searchTerm.trim();

        if (!trimmedSearch) return;

        navigate(`${appConfig.routes.customers}?search=${encodeURIComponent(trimmedSearch)}`);
        setSearchTerm("");
    };

    return (
        <div className="Header">
            <div className="header-container">
                <div className="header-right">
                    {user && (
                        <IconButton
                            className="menu-toggle"
                            onClick={toggleSidebar}
                            sx={{ color: "var(--gray-700)" }}
                            aria-label="פתיחת תפריט"
                        >
                            <MenuIcon />
                        </IconButton>
                    )}
                    <Logo />
                </div>

                {user && (
                    <div className="header-center">
                        <form className="search-bar" onSubmit={searchCustomers}>
                            <Search sx={{ color: "var(--gray-400)", fontSize: 20 }} />
                            <InputBase
                                placeholder="חיפוש לקוחות..."
                                className="search-input"
                                value={searchTerm}
                                onChange={(event) => setSearchTerm(event.target.value)}
                            />
                        </form>
                    </div>
                )}

                <div className="header-left">
                    {user && (
                        <div className="header-actions">
                            <Tooltip title={isDarkMode ? "מצב בהיר" : "מצב כהה"}>
                                <IconButton
                                    sx={{ color: "var(--gray-700)" }}
                                    aria-label={isDarkMode ? "מצב בהיר" : "מצב כהה"}
                                    onClick={() => setIsDarkMode(prev => !prev)}
                                >
                                    {isDarkMode ? <LightMode /> : <DarkMode />}
                                </IconButton>
                            </Tooltip>
                        </div>
                    )}
                    <AuthMenu />
                </div>
            </div>
        </div>
    );
}

export default Header;
