import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import customersService from "../../../Services/CustomersService";
import { toast } from "react-toastify";
import { authStore } from "../../../Redux/AuthState";
import appConfig from "../../../Utils/Config";
import "./AddCustomer.css";

export function AddCustomer(): JSX.Element {
    const { customerId } = useParams<{ customerId?: string }>();
    const isEditMode = !!customerId;
    const [name, setName] = useState("");
    const [adress, setAdress] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [customerStatus, setCustomerStatus] = useState(1);
    const navigate = useNavigate();

    const getCustomerData = useCallback(async () => {
        try {
            const customerData = await customersService.getCustomerById(+customerId!);
            setName(customerData.customer.name);
            setAdress(customerData.customer.adress);
            setPhoneNumber(customerData.customer.phoneNumber);
            setCustomerStatus(customerData.customer.customerStatus || 1);
        } catch (err: any) {
            toast.error("יוסי, לא הצלחנו לטעון את פרטי הלקוח לעריכה");
        }
    }, [customerId]);

    useEffect(() => {
        if (customerId) {
            getCustomerData();
        }
    }, [customerId, getCustomerData]);

    const addCustomer = async () => {
        const userId = authStore.getState().user?.userId;

        if (!userId) {
            toast.error("אין לך הרשאות לפעולה זו");
            return;
        }

        if (!name.trim() || !adress.trim() || !phoneNumber.trim()) {
            toast.error("יוסי, צריך למלא שם, כתובת ונייד");
            return;
        }

        const customerData = {
            customerId,
            name: name.trim(),
            adress: adress.trim(),
            phoneNumber: phoneNumber.trim(),
            customerStatus,
        };

        try {
            if (isEditMode) {
                await customersService.updateCustomer(customerData);
                toast.success("הלקוח עודכן בהצלחה");
            } else {
                await customersService.addCustomer(customerData, userId);
                toast.success("הלקוח נוסף בהצלחה");
            }
            navigate(appConfig.routes.customers);
        } catch (error: any) {
            toast.error(error.message || "יוסי, לא הצלחנו לשמור את הלקוח");
        }
    };

    return (
        <div className="AddCustomer">
            <h2>{isEditMode ? "עריכת לקוח" : "לקוח חדש"}</h2>
            <form onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                    <label>שם</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>כתובת</label>
                    <input
                        type="text"
                        value={adress}
                        onChange={(e) => setAdress(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>נייד</label>
                    <input
                        type="text"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="status">לקוח פעיל</label>
                    <input
                        id="status"
                        type="checkbox"
                        checked={customerStatus === 1}
                        onChange={() => setCustomerStatus(prevStatus => prevStatus === 1 ? 2 : 1)}
                    />
                </div>
                <input type="hidden" name="id" value={customerId ? +customerId : undefined} />
                <div className="form-group">
                    <button type="button" onClick={addCustomer}>שמירה</button>
                </div>
                <div className="form-group">
                    <button
                        type="button"
                        onClick={() => navigate(appConfig.routes.customers)}
                        style={{ backgroundColor: "#6c757d" }}
                    >
                        ביטול
                    </button>
                </div>
            </form>
        </div>
    );
}
