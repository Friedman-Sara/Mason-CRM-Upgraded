import React, { useState } from "react";
import { Lock, LockReset } from "@mui/icons-material";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import AuthService from "../../../Services/AuthService";
import "./ChangePassword.css";

type ChangePasswordForm = {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
};

function ChangePassword(): JSX.Element {
    const [isSaving, setIsSaving] = useState(false);
    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<ChangePasswordForm>();
    const newPassword = watch("newPassword");

    const submit = async (data: ChangePasswordForm) => {
        if (data.newPassword !== data.confirmPassword) {
            toast.error("יוסי, אימות הסיסמה החדשה לא תואם");
            return;
        }

        try {
            setIsSaving(true);
            await AuthService.changePassword(data.currentPassword, data.newPassword);
            toast.success("הסיסמה עודכנה בהצלחה");
            reset();
        } catch (error: any) {
            toast.error(error.message || "יוסי, לא הצלחנו לעדכן את הסיסמה. בדוק את הסיסמה הנוכחית ונסה שוב.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="ChangePassword">
            <section className="password-panel">
                <div className="password-heading">
                    <div className="password-icon">
                        <LockReset />
                    </div>
                    <div>
                        <p>אבטחה</p>
                        <h1>שינוי סיסמה</h1>
                    </div>
                </div>

                <form onSubmit={handleSubmit(submit)} className="password-form">
                    <label>
                        <span>סיסמה נוכחית</span>
                        <div className="password-input">
                            <Lock />
                            <input
                                type="password"
                                autoComplete="current-password"
                                {...register("currentPassword", { required: "צריך למלא סיסמה נוכחית" })}
                            />
                        </div>
                        {errors.currentPassword && <small>{errors.currentPassword.message}</small>}
                    </label>

                    <label>
                        <span>סיסמה חדשה</span>
                        <div className="password-input">
                            <Lock />
                            <input
                                type="password"
                                autoComplete="new-password"
                                {...register("newPassword", {
                                    required: "צריך למלא סיסמה חדשה",
                                    minLength: { value: 4, message: "הסיסמה חייבת להכיל לפחות 4 תווים" },
                                    maxLength: { value: 20, message: "הסיסמה יכולה להכיל עד 20 תווים" }
                                })}
                            />
                        </div>
                        {errors.newPassword && <small>{errors.newPassword.message}</small>}
                    </label>

                    <label>
                        <span>אימות סיסמה חדשה</span>
                        <div className="password-input">
                            <Lock />
                            <input
                                type="password"
                                autoComplete="new-password"
                                {...register("confirmPassword", {
                                    required: "צריך לאשר את הסיסמה החדשה",
                                    validate: value => value === newPassword || "אימות הסיסמה לא תואם"
                                })}
                            />
                        </div>
                        {errors.confirmPassword && <small>{errors.confirmPassword.message}</small>}
                    </label>

                    <button type="submit" disabled={isSaving}>
                        {isSaving ? "שומר..." : "עדכון סיסמה"}
                    </button>
                </form>
            </section>
        </div>
    );
}

export default ChangePassword;
