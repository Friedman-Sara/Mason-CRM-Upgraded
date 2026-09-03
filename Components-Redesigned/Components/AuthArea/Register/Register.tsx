import React from "react";
import { useForm } from "react-hook-form";
import AuthService from "../../../Services/AuthService";
import { toast } from "react-toastify";
import { NavLink, useNavigate } from "react-router-dom";
import appConfig from "../../../Utils/Config";
import "./Register.css";
import { Business, Person, Lock } from "@mui/icons-material";

interface RegisterForm {
    userName: string;
    password: string;
}

function Register(): JSX.Element {
    const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>();
    const navigate = useNavigate();

    async function send(user: RegisterForm) {
        try {
            await AuthService.register(user);
            toast.success("ברוך הבא! החשבון נוצר בהצלחה");
            setTimeout(() => navigate(appConfig.routes.dashboard), 800);
        } catch (error: any) {
            toast.error(error.message || "יוסי, לא הצלחנו ליצור את החשבון");
        }
    }

    return (
        <div className="Register">
            <div className="register-container">
                <div className="register-form-wrapper">
                    <div className="register-logo">
                        <div className="logo-icon-register">
                            <Business sx={{ fontSize: 32, color: "white" }} />
                        </div>
                        <h2>Yossi CRM</h2>
                    </div>

                    <div className="register-header">
                        <h1>יצירת חשבון</h1>
                        <p>הרשמה מהירה כדי להתחיל לנהל לקוחות, ספקים ויתרות במקום אחד.</p>
                    </div>

                    <form onSubmit={handleSubmit(send)} className="register-form">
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
                                    {...register("userName", { required: "צריך למלא שם משתמש" })}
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
                                    autoComplete="new-password"
                                    {...register("password", { required: "צריך למלא סיסמה" })}
                                />
                            </div>
                            {errors.password && <span className="error-message">{errors.password.message}</span>}
                        </div>

                        <button type="submit" className="btn-primary btn-register">
                            הרשמה
                        </button>
                    </form>

                    <div className="register-footer">
                        <p>
                            כבר יש לך חשבון?{" "}
                            <NavLink to={appConfig.routes.login}>התחברות</NavLink>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
