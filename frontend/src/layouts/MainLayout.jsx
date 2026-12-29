
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function MainLayout() {
    return (
        <div className="min-h-screen w-full bg-white overflow-x-hidden">
            <Navbar />

            <div className="flex flex-col md:flex-row pt-14 sm:pt-16">
                <Sidebar />

                <main className="
                    flex-1
                    min-w-0
                    w-full
                    p-3
                    sm:p-4
                    lg:p-6
                    md:ml-56
                    lg:ml-60
                ">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default MainLayout;
