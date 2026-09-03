import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import UserModel from "../../../Models/UserModel";
import { authStore } from "../../../Redux/AuthState";
import { Button, Typography } from "@mui/material";
import { FaSignOutAlt } from "react-icons/fa";
import appConfig from "../../../Utils/Config";

function AuthMenu(): JSX.Element {
    const [user, setUser] = useState<UserModel>();

    useEffect(() => {
        setUser(authStore.getState().user);

        const unsubscribe = authStore.subscribe(() => {
            setUser(authStore.getState().user);
        });

        return () => unsubscribe();
    }, []);

    return (
        <div className="AuthMenu">
            {!user && (
                <>
                    <span>שלום אורח</span>
                    <NavLink to={appConfig.routes.register}>הרשמה</NavLink>
                    <NavLink to={appConfig.routes.login}>התחברות</NavLink>
                </>
            )}
            {user && (
                <>
                    <Typography
                        variant="body1"
                        sx={{
                            fontWeight: 500,
                            mr: 1,
                            color: "var(--gray-700)"
                        }}
                    >
                        שלום יוסי
                    </Typography>

                    <NavLink to={appConfig.routes.logout}>
                        <Button
                            variant="outlined"
                            size="small"
                            sx={{
                                borderColor: "var(--gray-300)",
                                color: "var(--gray-700)",
                                textTransform: "none",
                                fontWeight: 600,
                                "&:hover": {
                                    borderColor: "var(--brand-700, #135A49)",
                                    backgroundColor: "var(--brand-50, #F2F8F5)",
                                    color: "var(--brand-800, #0E4438)"
                                }
                            }}
                        >
                            <FaSignOutAlt className="mr-2" /> יציאה
                        </Button>
                    </NavLink>
                </>
            )}
        </div>
    );
}

export default AuthMenu;
