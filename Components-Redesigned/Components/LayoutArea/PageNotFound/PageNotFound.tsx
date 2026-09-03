import "./PageNotFound.css";
import { NavLink } from "react-router-dom";
import appConfig from "../../../Utils/Config";

function PageNotFound(): JSX.Element {
  return (
    <div className="PageNotFound">
      <div className="illustration"></div>
      <h2>הדף שחיפשת לא נמצא</h2>
      <p>יכול להיות שהכתובת השתנתה או שהיא לא קיימת יותר.</p>
      <NavLink to={appConfig.routes.dashboard} className="btn-primary">
        חזרה לדשבורד
      </NavLink>
    </div>
  );
}

export default PageNotFound;
