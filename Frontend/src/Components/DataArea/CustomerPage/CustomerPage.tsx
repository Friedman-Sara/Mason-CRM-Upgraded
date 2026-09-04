import "./CustomerPage.css";
import { useParams } from "react-router-dom";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Tooltip } from "@mui/material";
import customersService from "../../../Services/CustomersService";
import { toast } from "react-toastify";
import { CustomerData } from "../../../Models/CustomerDataModel";
import { FileUpload } from "../FileUpload/FileUpload";
import appConfig from "../../../Utils/Config";

export function CustomerPage(): JSX.Element {
    const { customerId } = useParams<{ customerId: string }>();
    const [customerData, setCustomerData] = useState<CustomerData | null>(null);
    const [paymentAmount, setPaymentAmount] = useState<number | undefined>();
    const [expenseAmount, setExpenseAmount] = useState<number | undefined>();
    const [expenseCategory, setExpenseCategory] = useState<string>("");
    const [deletingDocumentId, setDeletingDocumentId] = useState<number | null>(null);
    const [documentPendingDelete, setDocumentPendingDelete] = useState<{ id: number; name: string } | null>(null);

    const currencyFormatter = useMemo(() => new Intl.NumberFormat("he-IL", {
        style: "currency",
        currency: "ILS",
        maximumFractionDigits: 0
    }), []);

    const getCustomerData = useCallback(async () => {
        try {
            const data = await customersService.getCustomerById(+customerId!);
            setCustomerData(data);
        } catch (err: any) {
            toast.error("יוסי, לא הצלחנו לטעון את תיק הלקוח");
        }
    }, [customerId]);

    useEffect(() => {
        getCustomerData();
    }, [getCustomerData]);

    const formatDate = (dateString: string): string => {
        return new Date(dateString).toLocaleDateString("he-IL", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        });
    };

    const addPayment = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!paymentAmount || paymentAmount <= 0) {
            toast.error("יוסי, צריך להזין סכום הכנסה חיובי");
            return;
        }

        try {
            await customersService.addPaymentToCustomer(+customerId!, {
                amount: paymentAmount,
                paymentDate: new Date().toISOString().split("T")[0],
                isPaid: true,
            });
            toast.success("הכנסה נוספה בהצלחה");
            setPaymentAmount(undefined);
            getCustomerData();
        } catch (err: any) {
            toast.error("לא הצלחנו להוסיף הכנסה");
        }
    };

    const addExpense = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!expenseAmount || expenseAmount <= 0) {
            toast.error("יוסי, צריך להזין סכום הוצאה חיובי");
            return;
        }
        if (!expenseCategory.trim()) {
            toast.error("יוסי, צריך לציין קטגוריית הוצאה");
            return;
        }

        try {
            await customersService.addExpenseToCustomer(+customerId!, {
                expenseTypeId: 1,
                chomarimCategory: expenseCategory.trim(),
                amount: expenseAmount,
                updateDate: new Date().toISOString().split("T")[0],
            });
            toast.success("הוצאה נוספה בהצלחה");
            setExpenseAmount(undefined);
            setExpenseCategory("");
            getCustomerData();
        } catch (err: any) {
            toast.error("לא הצלחנו להוסיף הוצאה");
        }
    };

    const requestDeleteDocument = (documentId: number, documentName: string) => {
        setDocumentPendingDelete({ id: documentId, name: documentName });
    };

    const cancelDeleteDocument = () => {
        setDocumentPendingDelete(null);
    };

    const confirmDeleteDocument = async () => {
        if (!documentPendingDelete) return;

        setDeletingDocumentId(documentPendingDelete.id);

        try {
            const result = await customersService.deleteDocument(+customerId!, documentPendingDelete.id);
            if (result.success) {
                toast.success(result.message || "המסמך נמחק בהצלחה");
                setDocumentPendingDelete(null);
                getCustomerData();
            } else {
                toast.error(result.message || "לא הצלחנו למחוק את המסמך");
            }
        } catch (error: any) {
            toast.error(error.message || "לא הצלחנו למחוק את המסמך");
        } finally {
            setDeletingDocumentId(null);
        }
    };

    const totalPayments = customerData?.payments?.reduce((sum, p) => sum + Number(p.amount), 0) || 0;
    const totalExpenses = customerData?.expenses?.reduce((sum, e) => sum + Number(e.amount), 0) || 0;
    const balance = totalPayments - totalExpenses;

    if (!customerData) {
        return <div className="CustomerPage"><div className="customer-loading">טוען את תיק הלקוח...</div></div>;
    }

    return (
        <div className="CustomerPage">
            <div className="customer-details" key={customerData.customer.customerId}>
                <section className="customer-summary">
                    <div className="customer-title">
                        <span className={customerData.customer.customerStatus === 1 ? "status-pill active" : "status-pill waiting"}>
                            {customerData.customer.customerStatus === 1 ? "פעיל" : "בהמתנה"}
                        </span>
                        <h2>{customerData.customer.name}</h2>
                        <p>תיק לקוח אישי ליוסי, עם תמונת מצב כספית ומסמכים במקום אחד.</p>
                    </div>

                    <div className="summary-grid">
                        <div className="summary-card balance">
                            <span>יתרה</span>
                            <strong className={balance >= 0 ? "positive" : "negative"}>{currencyFormatter.format(balance)}</strong>
                        </div>
                        <div className="summary-card">
                            <span>סה"כ הכנסות</span>
                            <strong>{currencyFormatter.format(totalPayments)}</strong>
                        </div>
                        <div className="summary-card">
                            <span>סה"כ הוצאות</span>
                            <strong>{currencyFormatter.format(totalExpenses)}</strong>
                        </div>
                        <div className="summary-card">
                            <span>מסמכים</span>
                            <strong>{customerData.documents.length}</strong>
                        </div>
                    </div>

                    <div className="contact-strip">
                        <div><span>כתובת</span><strong>{customerData.customer.adress || "לא צוינה"}</strong></div>
                        <div><span>נייד</span><strong>{customerData.customer.phoneNumber || "לא צוין"}</strong></div>
                    </div>
                </section>

                <div className="payments-expenses">
                    <div>
                        <h3>הכנסות</h3>
                        <form onSubmit={addPayment}>
                            <input
                                type="number"
                                required
                                min="1"
                                placeholder="סכום הכנסה"
                                value={paymentAmount ?? ""}
                                onChange={(e) => setPaymentAmount(+e.target.value)}
                            />
                            <div className="button-wrap">
                                <Tooltip title="הוספת הכנסה לתיק הלקוח">
                                    <button type="submit">הוספה</button>
                                </Tooltip>
                            </div>
                        </form>
                        <table>
                            <thead>
                                <tr>
                                    <th>סכום</th>
                                    <th>תאריך</th>
                                    <th>סטטוס</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customerData.payments?.length ? (
                                    customerData.payments.map((payment) => (
                                        <tr key={payment.paymentId}>
                                            <td>{currencyFormatter.format(payment.amount)}</td>
                                            <td>{formatDate(payment.paymentDate)}</td>
                                            <td>{payment.isPaid ? "שולם" : "לא שולם"}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr><td colSpan={3}>אין הכנסות להצגה</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div>
                        <h3>הוצאות</h3>
                        <form onSubmit={addExpense}>
                            <input
                                type="number"
                                required
                                min="1"
                                placeholder="סכום הוצאה"
                                value={expenseAmount ?? ""}
                                onChange={(e) => setExpenseAmount(+e.target.value)}
                            />
                            <input
                                type="text"
                                required
                                placeholder="קטגוריה"
                                value={expenseCategory}
                                onChange={(e) => setExpenseCategory(e.target.value)}
                                maxLength={100}
                            />
                            <div className="button-wrap">
                                <Tooltip title="הוספת הוצאה לתיק הלקוח">
                                    <button type="submit">הוספה</button>
                                </Tooltip>
                            </div>
                        </form>
                        <table>
                            <thead>
                                <tr>
                                    <th>סכום</th>
                                    <th>קטגוריה</th>
                                    <th>תאריך</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customerData.expenses?.length ? (
                                    customerData.expenses.map((expense) => (
                                        <tr key={expense.chomarimId}>
                                            <td>{currencyFormatter.format(expense.amount)}</td>
                                            <td>{expense.chomarimCategory || "לא צוין"}</td>
                                            <td>{formatDate(expense.updateDate)}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr><td colSpan={3}>אין הוצאות להצגה</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="payments-expenses documents">
                    <div>
                        <h3>מסמכים</h3>
                        <FileUpload customerId={+customerId!} getCustomerData={getCustomerData} />

                        <table>
                            <thead>
                                <tr>
                                    <th>שם מסמך</th>
                                    <th>תאריך</th>
                                    <th>פעולות</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customerData.documents.length > 0 ? (
                                    customerData.documents.map((document) => (
                                        <tr key={document.documentId}>
                                            <td>
                                                <a
                                                    target="_blank"
                                                    href={`${appConfig.uploadsUrl}/${document.filePath}`}
                                                    title={document.documentName}
                                                    rel="noopener noreferrer"
                                                >
                                                    {document.documentName}
                                                </a>
                                            </td>
                                            <td>{formatDate(document.uploadDate)}</td>
                                            <td>
                                                <Tooltip title="מחיקת מסמך מהלקוח">
                                                    <span>
                                                        <button
                                                            onClick={() => requestDeleteDocument(document.documentId, document.documentName)}
                                                            disabled={deletingDocumentId === document.documentId}
                                                            className="delete-document-btn"
                                                        >
                                                            {deletingDocumentId === document.documentId ? "מוחק..." : "מחק"}
                                                        </button>
                                                    </span>
                                                </Tooltip>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr><td colSpan={3}>אין מסמכים להצגה</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {documentPendingDelete && (
                <div className="confirm-overlay" role="dialog" aria-modal="true" aria-labelledby="delete-document-title">
                    <div className="confirm-dialog">
                        <div className="confirm-icon">!</div>
                        <div>
                            <h3 id="delete-document-title">לאשר מחיקת מסמך?</h3>
                            <p>יוסי, המסמך "{documentPendingDelete.name}" יוסר מתיק הלקוח.</p>
                        </div>
                        <div className="confirm-actions">
                            <button
                                type="button"
                                className="confirm-secondary"
                                onClick={cancelDeleteDocument}
                                disabled={deletingDocumentId === documentPendingDelete.id}
                            >
                                ביטול
                            </button>
                            <button
                                type="button"
                                className="confirm-danger"
                                onClick={confirmDeleteDocument}
                                disabled={deletingDocumentId === documentPendingDelete.id}
                            >
                                {deletingDocumentId === documentPendingDelete.id ? "מוחק..." : "כן, למחוק"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
