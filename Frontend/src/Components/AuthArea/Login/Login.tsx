import React from 'react';
import { useForm } from 'react-hook-form';
import CredentialsModel from '../../../Models/CredentialsModel';
import AuthService from '../../../Services/AuthService';
import { toast } from 'react-toastify';
import { NavLink, useNavigate } from 'react-router-dom';
import appConfig from '../../../Utils/Config';
import './Login.css';
import { Business, Person, Lock } from '@mui/icons-material';

function Login(): JSX.Element {
    const { register, handleSubmit, formState: { errors } } = useForm<CredentialsModel>();
    const navigate = useNavigate();

    async function send(credentials: CredentialsModel) {
        try {
            await AuthService.login(credentials);
            toast.success('טוב שחזרת!');
            setTimeout(() => navigate(appConfig.routes.dashboard), 1000);
        } catch (error: any) {
            toast.error(error.message);
        }
    }

    return (
        <div className="Login">
            <div className="login-container">
                {/* Right Side - Form */}
                <div className="login-form-section">
                    <div className="login-form-wrapper">
                        <div className="login-logo">
                            <div className="logo-icon-login">
                                <Business sx={{ fontSize: 32, color: 'white' }} />
                            </div>
                            <h2>Mason CRM</h2>
                        </div>

                        <div className="login-header">
                            <h1>ברוכים הבאים</h1>
                            <p>התחבר לחשבון שלך כדי להמשיך</p>
                        </div>

                        <form onSubmit={handleSubmit(send)} className="login-form">
                            <div className="form-group">
                                <label htmlFor="userName">שם משתמש</label>
                                <div className="input-wrapper">
                                    <Person className="input-icon" />
                                    <input
                                        id="userName"
                                        type="text"
                                        placeholder="הכנס את שם המשתמש"
                                        autoComplete="username"
                                        autoFocus
                                        {...register("userName", { required: "שדה חובה" })}
                                    />
                                </div>
                                {errors.userName && <span className="error-message">{errors.userName.message}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">סיסמא</label>
                                <div className="input-wrapper">
                                    <Lock className="input-icon" />
                                    <input
                                        id="password"
                                        type="password"
                                        placeholder="הכנס את הסיסמא"
                                        autoComplete="current-password"
                                        {...register("password", { required: "שדה חובה" })}
                                    />
                                </div>
                                {errors.password && <span className="error-message">{errors.password.message}</span>}
                            </div>

                            <button type="submit" className="btn-primary btn-login">
                                התחבר
                            </button>
                        </form>

                        <div className="login-footer">
                            <p>
                                אין לך חשבון?{' '}
                                <NavLink to={appConfig.routes.register}>הירשם עכשיו</NavLink>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Left Side - Branding */}
                <div className="login-branding-section">
                    <div className="branding-content">
                        <div className="branding-icon">
                            <Business sx={{ fontSize: 80, color: 'white' }} />
                        </div>
                        <h2>מערכת ניהול לקוחות מתקדמת</h2>
                        <p>נהל את העסק שלך בצורה חכמה ויעילה עם מערכת CRM המובילה</p>
                        <div className="branding-features">
                            <div className="feature-item">
                                <span className="feature-icon">✓</span>
                                <span>ניהול לקוחות מתקדם</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">✓</span>
                                <span>דוחות ויתרות בזמן אמת</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">✓</span>
                                <span>ממשק נוח וידידותי</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;