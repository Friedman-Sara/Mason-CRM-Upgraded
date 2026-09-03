import React, { useCallback, useEffect, useState } from "react";
import "./CustomersList.css";
import CustomersModel from "../../../Models/CustomersModel";
import { authStore } from "../../../Redux/AuthState";
import customersService from "../../../Services/CustomersService";
import { toast } from "react-toastify";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Tooltip } from "@mui/material";
import { FaCheckCircle, FaEdit, FaTimesCircle, FaTrash } from "react-icons/fa";
import appConfig from "../../../Utils/Config";

export function CustomersList(): JSX.Element {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [customers, setCustomers] = useState<CustomersModel[]>([]);
    const [freeSearch, setFreeSearch] = useState(searchParams.get("search") || "");
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(0);
    const [itemPerPage] = useState(9);
    const [customerForDelete, setCustomerForDelete] = useState<CustomersModel>();
    const [confirm, setConfirm] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const loadCustomers = useCallback(async (searchValue: string, offset: number, append = false) => {
        try {
            setIsLoading(true);
            const userId = authStore.getState().user?.userId;
            if (!userId) throw new Error("אין משתמש מחובר");

            const results = await customersService.getAllCustomers(userId, searchValue, offset, itemPerPage);
            setCustomers(prevCustomers => append ? [...prevCustomers, ...results.customers] : results.customers);
            setTotalRecords(results.count);
        } catch (err: any) {
            toast.error(err.message || "יוסי, לא הצלחנו לטעון את רשימת הלקוחות");
        } finally {
            setIsLoading(false);
        }
    }, [itemPerPage]);

    useEffect(() => {
        const searchFromUrl = searchParams.get("search") || "";
        setFreeSearch(searchFromUrl);
        setCurrentPage(0);
    }, [searchParams]);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            setCurrentPage(0);
            loadCustomers(freeSearch.trim(), 0);
        }, 300);

        return () => window.clearTimeout(timeoutId);
    }, [freeSearch, loadCustomers]);

    const loadMore = () => {
        const nextPage = currentPage + itemPerPage;
        setCurrentPage(nextPage);
        loadCustomers(freeSearch, nextPage, true);
    };

    const search = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setCurrentPage(0);
        loadCustomers(freeSearch.trim(), 0);
    };

    const openCustomer = (customerId: number | null) => {
        if (customerId) navigate(appConfig.routes.customerView(customerId));
    };

    const goToAddCustomerPage = (customerId?: number) => {
        navigate(customerId ? appConfig.routes.customerEdit(customerId) : appConfig.routes.customerNew);
    };

    const toggleStatus = async (event: React.MouseEvent, customer: CustomersModel) => {
        event.stopPropagation();
        const userId = authStore.getState().user?.userId;
        if (!userId) {
            toast.error("אין לך הרשאות לפעולה זו");
            return;
        }

        try {
            const updatedStatus = customer.customerStatus === 1 ? 2 : 1;
            await customersService.updateCustomer({ ...customer, customerStatus: updatedStatus });
            setCustomers(prevCustomers => prevCustomers.map(item =>
                item.customerId === customer.customerId ? { ...item, customerStatus: updatedStatus } : item
            ));
            toast.success("סטטוס הלקוח עודכן בהצלחה");
        } catch (error) {
            toast.error("יוסי, עדכון הסטטוס נכשל. נסה שוב.");
        }
    };

    const trashCustomer = async (e: React.FormEvent<HTMLFormElement>, customer: CustomersModel) => {
        e.preventDefault();
        const userId = authStore.getState().user?.userId;
        if (!userId) {
            toast.error("אין לך הרשאות לפעולה זו");
            return;
        }

        try {
            await customersService.updateCustomer({ ...customer, customerStatus: 0 });
            setCustomers(prevCustomers => prevCustomers.filter(item => item.customerId !== customer.customerId));
            setTotalRecords(prevTotal => Math.max(prevTotal - 1, 0));
            toast.success("הלקוח נמחק בהצלחה");
            setConfirm(false);
            setCustomerForDelete(undefined);
        } catch (error) {
            toast.error("יוסי, לא הצלחנו למחוק את הלקוח");
        }
    };

    return (
        <div className="CustomersList">
            {confirm && (
                <div className="confirmation">
                    <form onSubmit={(e) => customerForDelete && trashCustomer(e, customerForDelete)}>
                        <p>האם למחוק את {customerForDelete?.name}?</p>
                        <div className="wrap-icons">
                            <button type="button" className="cancel-btn" onClick={() => setConfirm(false)}>ביטול</button>
                            <button type="submit" className="conf-btn">מחיקה</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="head-list">
                <form className="search-form" onSubmit={search}>
                    <input
                        type="text"
                        value={freeSearch}
                        onChange={(e) => setFreeSearch(e.target.value)}
                        placeholder="שם, כתובת או נייד"
                    />
                    <button type="submit">חיפוש</button>
                </form>
                <div>
                    <button onClick={() => goToAddCustomerPage()}>לקוח חדש +</button>
                </div>
            </div>

            <span className="found-txt">
                {isLoading ? "טוען לקוחות..." : <>נמצאו <span>{totalRecords}</span> לקוחות</>}
            </span>

            <div className="customers-container">
                {customers.length > 0 ? (
                    customers.map(customer => (
                        <div
                            key={customer.customerId}
                            className="customer-card clickable"
                            onClick={() => openCustomer(customer.customerId)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") openCustomer(customer.customerId);
                            }}
                        >
                            <Tooltip title="לחיצה משנה בין פעיל להמתנה">
                                <button
                                    className={`button-status ${customer.customerStatus === 1 ? "btn-active" : "btn-inactive"}`}
                                    onClick={(event) => toggleStatus(event, customer)}
                                >
                                    {customer.customerStatus === 1 ? (
                                        <>
                                            <FaCheckCircle className="mr-2" /> פעיל
                                        </>
                                    ) : (
                                        <>
                                            <FaTimesCircle className="mr-2" /> בהמתנה
                                        </>
                                    )}
                                </button>
                            </Tooltip>

                            <h3>{customer.name}</h3>
                            <p><strong>כתובת:</strong> {customer.adress}</p>
                            <p><strong>נייד:</strong> {customer.phoneNumber}</p>

                            <div className="action-buttons">
                                <div className="wrap-icons">
                                    <Tooltip title="מחיקת לקוח">
                                        <button
                                            className="button-icon"
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                setCustomerForDelete(customer);
                                                setConfirm(true);
                                            }}
                                        >
                                            <FaTrash className="mr-2" />
                                        </button>
                                    </Tooltip>
                                    <Tooltip title="עריכת פרטי לקוח">
                                        <button
                                            className="button-icon"
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                if (customer.customerId) goToAddCustomerPage(customer.customerId);
                                            }}
                                        >
                                            <FaEdit className="mr-2" />
                                        </button>
                                    </Tooltip>
                                </div>
                                <span className="card-hint">לחץ לפתיחת תיק לקוח</span>
                            </div>
                        </div>
                    ))
                ) : (
                    !isLoading && <p className="empty-state">לא נמצאו לקוחות להצגה</p>
                )}

                {totalRecords > customers.length && (
                    <div className="wrap-load-btn">
                        <button className="load-more" onClick={loadMore}>הצג לקוחות נוספים</button>
                    </div>
                )}
            </div>
        </div>
    );
}
