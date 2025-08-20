import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

const Layout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(true); 
    const [mobileOpen, setMobileOpen] = useState(false); 

    return (
        <div className="flex h-screen w-screen overflow-hidden">
            {/* Sidebar */}
            <div className={`hidden md:block transition-all duration-300 ${sidebarOpen ? "w-64" : "w-20"}`}>
                <Sidebar collapsed={!sidebarOpen} />
            </div>

            {/* Mobile Sidebar */}
            <div
                className={`fixed inset-0 z-40 transition-transform transform md:hidden ${mobileOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <Sidebar closeSidebar={() => setMobileOpen(false)} />
            </div>

            {/* Main Content */}
            <div className="flex flex-col flex-1 overflow-hidden">
                <Header
                    onMobileMenuClick={() => setMobileOpen(true)}
                    onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
                    isSidebarCollapsed={!sidebarOpen}
                />
                <main className="flex-1 overflow-auto p-1 bg-white">{children}</main>
            </div>
        </div>
    );
};

export default Layout;
