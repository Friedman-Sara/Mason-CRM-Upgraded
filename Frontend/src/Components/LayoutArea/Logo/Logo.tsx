import React from "react";
import { NavLink } from "react-router-dom";
import "./Logo.css";
import appConfig from "../../../Utils/Config";
import { Business } from "@mui/icons-material";

function Logo(): JSX.Element {
    return (
        <NavLink to={appConfig.routes.dashboard} className="Logo">
            <div className="logo-icon">
                <Business sx={{ fontSize: 32, color: 'white' }} />
            </div>
            <div className="logo-text">
                <span className="logo-name">Yossi</span>
                <span className="logo-subtitle">CRM</span>
            </div>
        </NavLink>
    );
}

export default Logo;
