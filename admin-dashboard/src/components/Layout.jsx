import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { useContext } from "react";

const Layout = () => {
    const { theme } = useContext(ThemeContext);

    return (
        <div className='flex flex-1 overflow-hidden h-screen'>

            <div>
                <Sidebar />
            </div>

            <div className="flex flex-col flex-1 overflow-hidden">
                <Navbar />

                <div className={`flex-1 overflow-hidden p-6 ${theme === "dark"
                    ? "bg-[#14213f] text-white"
                    : "bg-gray-200 text-gray-600"
                    }`}>
                    <Outlet className=''/>
                </div>
            </div>

        </div>
    );
};

export default Layout;