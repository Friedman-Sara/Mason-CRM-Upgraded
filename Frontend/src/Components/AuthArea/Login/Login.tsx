import React from "react";
import { useForm } from "react-hook-form";
import CredentialsModel from "../../../Models/CredentialsModel";
import AuthService from "../../../Services/AuthService";
import { toast } from "react-toastify";
import { NavLink, useNavigate } from "react-router-dom";
import appConfig from "../../../Utils/Config";
import "./Login.css";
import { Business, Person, Lock } from "@mui/icons-material";

function Login(): JSX.Element {
    const { register, handleSubmit, formState: { errors } } = useForm<CredentialsModel>();
    const navigate = useNavigate();

    async function send(credentials: CredentialsModel) {
        try {
            await AuthService.login(credentials);
            toast.success("יוסי, טוב שחזרת");
            setTimeout(() => navigate(appConfig.routes.dashboard), 600);
        } catch (error: any) {
            toast.error(error.message || "לא הצלחנו להתחבר. בדוק שם משתמש וסיסמה ונסה שוב.");
        }
    }

    return (
        <div className="Login">
            <div className="login-container">
                <div className="login-form-section">
                    <div className="login-form-wrapper">
                        <div className="login-logo">
                            <div className="logo-icon-login">
                                <Business sx={{ fontSize: 32, color: "white" }} />
                            </div>
                            <h2>Yossi CRM</h2>
                        </div>

                        <div className="login-header">
                            <h1>ברוך הבא, יוסי</h1>
                            <p>המערכת האישית שלך לניהול לקוחות, ספקים ויתרות.</p>
                        </div>

                        <form onSubmit={handleSubmit(send)} className="login-form">
                            <div className="form-group">
                                <label htmlFor="userName">שם משתמש</label>
                                <div className="input-wrapper">
                                    <Person className="input-icon" />
                                    <input
                                        id="userName"
                                        type="text"
                                        placeholder="שם משתמש"
                                        autoComplete="username"
                                        autoFocus
                                        {...register("userName", { required: "יוסי, צריך למלא שם משתמש" })}
                                    />
                                </div>
                                {errors.userName && <span className="error-message">{errors.userName.message}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">סיסמה</label>
                                <div className="input-wrapper">
                                    <Lock className="input-icon" />
                                    <input
                                        id="password"
                                        type="password"
                                        placeholder="סיסמה"
                                        autoComplete="current-password"
                                        {...register("password", { required: "יוסי, צריך למלא סיסמה" })}
                                    />
                                </div>
                                {errors.password && <span className="error-message">{errors.password.message}</span>}
                            </div>

                            <button type="submit" className="btn-primary btn-login">
                                התחברות
                            </button>
                        </form>

                        <div className="login-footer">
                            <p>
                                אין לך חשבון?{" "}
                                <NavLink to={appConfig.routes.register}>הרשמה</NavLink>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="login-branding-section">
                    <div className="branding-content">
                        <div className="branding-icon">
                            <Business sx={{ fontSize: 80, color: "white" }} />
                        </div>
                        <h2>המרכז העסקי של יוסי</h2>
                        <p>מקום אחד, נקי ומסודר, לניהול לקוחות, ספקים, מסמכים ותזרים.</p>
                        <div className="branding-features">
                            <div className="feature-item">
                                <span className="feature-icon">✓</span>
                                <span>לקוחות ופעילות במקום אחד</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">✓</span>
                                <span>יתרות ודוחות ברורים</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">✓</span>
                                <span>חוויה אישית ומהירה ליוסי</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
