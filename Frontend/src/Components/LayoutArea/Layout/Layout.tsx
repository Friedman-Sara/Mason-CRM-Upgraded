import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import Routing from "../Routing/Routing";
import "../../styles/design-system.css";
import "./Layout.css";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { authStore } from "../../../Redux/AuthState";

function Layout(): JSX.Element {
    const location = useLocation();
    const [user, setUser] = useState(authStore.getState().user);

    useEffect(() => {
        const unsubscribe = authStore.subscribe(() => {
            setUser(authStore.getState().user);
        });
        return unsubscribe;
    }, []);

    // רשימת דפים שלא צריכים סיידבר
    const hideMenuRoutes = ['/auth/login', '/auth/register', '/auth/logout'];
    const shouldShowSidebar = user && !hideMenuRoutes.includes(location.pathname);

    return (
        <div className="Layout">
            <Header />

            {shouldShowSidebar && <Sidebar />}

            <main className={shouldShowSidebar ? 'with-sidebar' : ''}>
                <div className="main-content">
                    <Routing />
                </div>
            </main>

            <footer className={shouldShowSidebar ? 'with-sidebar' : ''}>
                <Footer />
            </footer>
        </div>
    );
}
export default Layout;