import { Outlet } from "react-router-dom";
import AdminNavigationBar from "./navbaradmin";

const AdminLayout = () => {
    return (
        <div>
            <AdminNavigationBar />
            <Outlet/>
        </div>
    )
}

export default AdminLayout;