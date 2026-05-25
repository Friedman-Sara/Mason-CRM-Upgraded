import React, { useEffect, useState } from "react";
import { LineChart } from "@mui/x-charts/LineChart";
import { TrendingUp, Calendar, BarChart3, DollarSign, RefreshCw, Eye, Target, Activity } from "lucide-react";
import customersService from "../../../Services/CustomersService";
import { authStore } from "../../../Redux/AuthState";
import { toast } from "react-toastify";

export function BasicLineChart(): JSX.Element {
  const [type, setType] = useState<string>("חודשים")
  const [xValues, setXValues] = useState<string[]|number[]>([]);
  const [yValues, setYValues] = useState<number[]>([]); 
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false); // ✨ לאנימציית fade-in

  // טעינת נתונים אמיתיים מהשרת
  useEffect(() => {
    loadRealData();
  }, [type]);

  // ✨ אנימציית Fade-in כשהנתונים נטענים
  useEffect(() => {
    if (!isLoading && yValues.length > 0) {
      const timer = setTimeout(() => setIsVisible(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isLoading, yValues]);

  const loadRealData = async () => {
    setIsLoading(true);
    setIsVisible(false); // ✨ החבא את הגרף בזמן טעינה
    
    try {
      const userId = authStore.getState().user?.userId;
      if (!userId) {
        toast.error("יש להתחבר למערכת");
        return;
      }

      if (type === 'חודשים') {
        const data = await customersService.fetchBalancePerMonth(userId);
        setXValues(data.months.map(month => {
          const date = new Date(month);
          const monthNames = ['ינו׳', 'פבר׳', 'מרץ', 'אפר׳', 'מאי', 'יוני', 'יולי', 'אוג׳', 'ספט׳', 'אוק׳', 'נוב׳', 'דצמ׳'];
          return monthNames[date.getMonth()];
        }));
        setYValues(data.values);
      } else {
        const data = await customersService.fetchBalancePerYear(userId);
        setXValues(data.years);
        setYValues(data.values);
      }
    } catch (error: any) {
      console.error("Error loading balance data:", error);
      toast.error("שגיאה בטעינת נתוני היתרות");
      setXValues([]);
      setYValues([]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleType = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setType(type === "חודשים" ? 'שנים' : 'חודשים');
  }

  const refreshData = () => {
    loadRealData();
  }

  const currentBalance = yValues.length > 0 ? yValues[yValues.length - 1] : 0;

  // ✨ Counter Animation Component
  const AnimatedCounter = ({ end, duration = 2000 }: { end: number; duration?: number }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isVisible) {
        setCount(0);
        return;
      }

      let startTime: number;
      let animationFrame: number;

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        const easeOutQuad = (t: number) => t * (2 - t);
        const easedProgress = easeOutQuad(progress);
        
        setCount(Math.floor(easedProgress * end));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);

      return () => cancelAnimationFrame(animationFrame);
    }, [end, duration, isVisible]);

    return <>{count.toLocaleString('he-IL')}</>;
  };

  return ( 
    <div className="dashboard-container">
      
      {/* כותרת ראשית */}
      <div className="dashboard-header" style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(-20px)',
        transition: 'all 0.6s ease-out'
      }}>
        <div className="header-content">
          <div className="header-title-section">
            <div className="title-text">
              <h1 className="main-title">לוח הביצועים הכספיים - יתרה מצטברת</h1>
            </div>
          </div>
          
          <div className="header-controls">
            <div className="view-toggle">
              <button 
                onClick={toggleType}
                className="toggle-btn"
              >
                <div className="toggle-content">
                  {type === 'חודשים' ? <Calendar className="toggle-icon" /> : <BarChart3 className="toggle-icon" />}
                  <span>תצוגה לפי {type == 'חודשים' ? 'שנים' : 'חודשים'}</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* אזור הגרף הראשי */}
      <div className="chart-panel" style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'scale(1)' : 'scale(0.95)',
        transition: 'all 0.8s ease-out 0.2s'
      }}>
        <div className="chart-content-area">
          {isLoading ? (
            <div className="loading-state">
              <div className="loading-animation">
                <div className="loading-spinner"></div>
                <div className="loading-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              <h3 className="loading-title">טוען נתונים...</h3>
              <p className="loading-text">מכין את הגרף עבורך</p>
            </div>
          ) : yValues.length === 0 ? (
            <div className="empty-state">
              <div className="empty-illustration">
                <BarChart3 className="empty-icon" />
                <div className="empty-circle"></div>
              </div>
              <h3 className="empty-title">אין נתונים זמינים</h3>
              <p className="empty-text">לא נמצאו נתוני יתרות לתקופה שנבחרה</p>
              <button onClick={refreshData} className="empty-action">
                <RefreshCw className="empty-action-icon" />
                <span>נסה שוב</span>
              </button>
            </div>
          ) : (
            <div className="chart-wrapper">
              <LineChart
                key={`${type}-${xValues.length}`}
                xAxis={[{ 
                  scaleType: "band", 
                  data: xValues,
                  label: type === 'חודשים' ? "חודש" : 'שנה',
                  labelStyle: {
                    fontSize: 14,
                    fontWeight: '600',
                    fill: '#6b7280',
                    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
                  }
                }]}
                yAxis={[
                  {
                    position: "left",
                    label: "יתרה מצטברת (₪)",
                    labelStyle: {
                      fontSize: 14,
                      fontWeight: '600',
                      fill: '#6b7280',
                      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
                    }
                  }
                ]}
                series={[{ 
                  data: yValues,
                  color: '#3b82f6',
                  curve: 'catmullRom',
                  area: true
                }]}
                width={1000}
                height={450}
                margin={{ left: 100, right: 50, top: 40, bottom: 80 }}
                grid={{ vertical: true, horizontal: true }}
                sx={{
                  '.MuiLineElement-root': {
                    strokeWidth: 3,
                    filter: 'drop-shadow(0 2px 8px rgba(59, 130, 246, 0.2))',
                    stroke: 'url(#lineGradient)'
                  },
                  '.MuiAreaElement-root': {
                    fill: 'url(#areaGradient)',
                    opacity: 1
                  },
                  '.MuiMarkElement-root': {
                    strokeWidth: 2,
                    r: 5,
                    fill: '#ffffff',
                    stroke: '#3b82f6',
                    filter: 'drop-shadow(0 1px 3px rgba(59, 130, 246, 0.3))',
                    transition: 'all 0.2s ease'
                  },
                  '.MuiChartsGrid-line': {
                    stroke: '#f1f5f9',
                    strokeWidth: 1,
                    opacity: 0.8
                  },
                  '.MuiChartsAxis-line': {
                    stroke: '#d1d5db',
                    strokeWidth: 1
                  },
                  '.MuiChartsAxis-tick': {
                    stroke: '#d1d5db',
                    strokeWidth: 1
                  },
                  '.MuiChartsAxis-tickLabel': {
                    fill: '#6b7280',
                    fontSize: 12,
                    fontWeight: 500,
                    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
                  }
                }}
              />
              
              {/* SVG Gradients for the chart */}
              <svg width="0" height="0" style={{position: 'absolute'}}>
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="50%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                  <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(59, 130, 246, 0.2)" />
                    <stop offset="100%" stopColor="rgba(59, 130, 246, 0.02)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          )}
        </div>
      </div>
      
      {/* פוטר עם יתרה מונפשת */}
      <div className="dashboard-footer" style={{
        opacity: isVisible ? 1 : 0,
        transition: 'all 0.6s ease-out 0.4s'
      }}>
        <div className="status-bar">
          <div className="status-indicator">
            <div className="status-dot"></div>
            <span className="status-text">
              יתרה נוכחית: <strong style={{ fontSize: '1.1rem', color: currentBalance >= 0 ? '#059669' : '#dc2626' }}>
                <AnimatedCounter end={currentBalance} />
              </strong> ₪
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}