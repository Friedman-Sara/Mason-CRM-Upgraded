import React, { useCallback, useEffect, useMemo, useState } from "react";
import { LineChart } from "@mui/x-charts/LineChart";
import { Tooltip } from "@mui/material";
import { RefreshCw } from "lucide-react";
import customersService from "../../../Services/CustomersService";
import { authStore } from "../../../Redux/AuthState";
import { toast } from "react-toastify";
import "./BasicLineChart.css";

type ReportType = "months" | "years";

function completeMonthlySeries(months: string[], values: number[]): { labels: string[]; values: number[] } {
  if (months.length === 0) return { labels: [], values: [] };

  const formatter = new Intl.DateTimeFormat("he-IL", { month: "short", year: "2-digit" });
  const monthMap = new Map<string, number>();

  months.forEach((month, index) => {
    const date = new Date(month);
    monthMap.set(`${date.getFullYear()}-${date.getMonth()}`, values[index] ?? 0);
  });

  const firstDate = new Date(months[0]);
  const lastDate = new Date(months[months.length - 1]);
  const cursor = new Date(firstDate.getFullYear(), firstDate.getMonth(), 1);
  const end = new Date(lastDate.getFullYear(), lastDate.getMonth(), 1);
  const labels: string[] = [];
  const completedValues: number[] = [];
  let lastBalance = 0;

  while (cursor <= end) {
    const key = `${cursor.getFullYear()}-${cursor.getMonth()}`;
    if (monthMap.has(key)) {
      lastBalance = monthMap.get(key)!;
    }

    labels.push(formatter.format(cursor));
    completedValues.push(lastBalance);
    cursor.setMonth(cursor.getMonth() + 1);
  }

  return { labels, values: completedValues };
}

export function BasicLineChart(): JSX.Element {
  const [type, setType] = useState<ReportType>("months");
  const [xValues, setXValues] = useState<string[] | number[]>([]);
  const [yValues, setYValues] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const currencyFormatter = useMemo(() => new Intl.NumberFormat("he-IL", {
    style: "currency",
    currency: "ILS",
    maximumFractionDigits: 0
  }), []);

  const currentBalance = yValues.length > 0 ? yValues[yValues.length - 1] : 0;
  const previousBalance = yValues.length > 1 ? yValues[yValues.length - 2] : 0;
  const balanceChange = currentBalance - previousBalance;

  const loadRealData = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const userId = authStore.getState().user?.userId;
      if (!userId) {
        toast.error("יוסי, צריך להתחבר כדי לראות את הדוחות");
        setXValues([]);
        setYValues([]);
        return;
      }

      if (type === "months") {
        const data = await customersService.fetchBalancePerMonth(userId);
        const completedSeries = completeMonthlySeries(data.months, data.values);
        setXValues(completedSeries.labels);
        setYValues(completedSeries.values);
      } else {
        const data = await customersService.fetchBalancePerYear(userId);
        setXValues(data.years);
        setYValues(data.values);
      }
    } catch (error: any) {
      setErrorMessage("יוסי, לא הצלחנו לטעון את נתוני היתרה. כדאי לנסות שוב בעוד רגע.");
      toast.error("לא הצלחנו לטעון את הגרף");
      setXValues([]);
      setYValues([]);
    } finally {
      setIsLoading(false);
    }
  }, [type]);

  useEffect(() => {
    loadRealData();
  }, [loadRealData]);

  return (
    <div className="BalanceReport">
      <div className="report-header">
        <div>
          <p className="eyebrow">דוחות ליוסי</p>
          <h1>יתרה מצטברת</h1>
          <p>מעקב פשוט וברור אחרי הכנסות מול הוצאות לאורך זמן.</p>
        </div>

        <div className="report-actions">
          <Tooltip title="החלפה בין תצוגה חודשית לשנתית">
            <button
              className={`period-toggle ${type === "years" ? "years" : "months"}`}
              onClick={() => setType(prevType => prevType === "months" ? "years" : "months")}
              type="button"
            >
              <span>חודשי</span>
              <span>שנתי</span>
            </button>
          </Tooltip>

          <Tooltip title="טעינה מחדש של נתוני הגרף">
            <span>
              <button className="refresh-action" onClick={loadRealData} disabled={isLoading} type="button">
                <RefreshCw size={18} /> רענון
              </button>
            </span>
          </Tooltip>
        </div>
      </div>

      <div className="report-summary">
        <div>
          <span>יתרה נוכחית</span>
          <strong className={currentBalance >= 0 ? "positive" : "negative"}>
            {currencyFormatter.format(currentBalance)}
          </strong>
        </div>
        <div>
          <span>שינוי אחרון</span>
          <strong className={balanceChange >= 0 ? "positive" : "negative"}>
            {currencyFormatter.format(balanceChange)}
          </strong>
        </div>
        <div>
          <span>תצוגה</span>
          <strong>{type === "months" ? "רצף חודשים" : "5 שנים אחרונות"}</strong>
        </div>
      </div>

      <div className="chart-panel">
        {isLoading ? (
          <div className="chart-state">טוען את הנתונים של יוסי...</div>
        ) : errorMessage ? (
          <div className="chart-state error">{errorMessage}</div>
        ) : yValues.length === 0 ? (
          <div className="chart-state">עדיין אין נתונים להצגה בתקופה הזו.</div>
        ) : (
          <div className="chart-frame">
            <LineChart
              aria-label="יתרה מצטברת בשקלים"
              xAxis={[{
                scaleType: "band",
                data: xValues,
                label: type === "months" ? "חודש" : "שנה"
              }]}
              series={[{
                data: yValues,
                color: currentBalance >= 0 ? "#135A49" : "#AE4430",
                curve: "linear",
                area: true,
                label: "יתרה"
              }]}
              height={360}
              margin={{ left: 78, right: 16, top: 26, bottom: 56 }}
              grid={{ horizontal: true }}
              sx={{
                direction: "ltr",
                ".MuiChartsAxis-tickLabel": {
                  fill: "var(--gray-600)",
                  fontSize: 12
                },
                ".MuiChartsAxis-label": {
                  fill: "var(--gray-600)"
                },
                ".MuiChartsGrid-line": {
                  stroke: "var(--gray-200)"
                },
                ".MuiLineElement-root": {
                  strokeWidth: 3
                },
                ".MuiAreaElement-root": {
                  opacity: 0.12
                }
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
