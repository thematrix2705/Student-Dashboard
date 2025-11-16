import { Outlet } from "react-router-dom";
import NavigationBar from "./navbar";

const Layout = () => {
    return (
        <div>
            <NavigationBar />
            <Outlet />
        </div>
    );
};

export default Layout; 
