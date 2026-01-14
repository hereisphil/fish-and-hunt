import { Outlet } from "react-router-dom/dist";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import ScrollToTop from "../components/ScrollToTop";

export const Layout = () => {
    return (
        <ScrollToTop>
            <div className="app-shell">
                <Navbar />
                <main className="app-main">
                    <Outlet />
                </main>
                <Footer />
            </div>
        </ScrollToTop>
    );
};
