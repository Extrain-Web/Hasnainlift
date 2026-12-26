import { useEffect } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router";
import { AuthProvider, ToastProvider } from "./Providers";
import { useAuth } from "./context";
import { Spinner } from "./ui";
import AdminLayout from "./AdminLayout";
import Login from "./pages/Login";
import Overview from "./pages/Overview";
import Inquiries from "./pages/Inquiries";
import Reviews from "./pages/Reviews";
import PagesList from "./pages/PagesList";
import PageEditor from "./pages/PageEditor";
import MediaLibrary from "./pages/MediaLibrary";
import Users from "./pages/Users";
import Account from "./pages/Account";
import EditorProvider from "./editor/EditorProvider";

const RequireAuth = () => {
    const { user } = useAuth();
    if (user === undefined) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#070b11] text-amber-400">
                <Spinner className="h-8 w-8" />
            </div>
        );
    }
    if (user === null) return <Navigate to="/admin/login" replace />;
    return <Outlet />;
};

const AdminApp = () => {
    useEffect(() => {
        const meta = document.createElement("meta");
        meta.name = "robots";
        meta.content = "noindex";
        document.head.appendChild(meta);
        const prevTitle = document.title;
        document.title = "Admin | Hasnain Lift";
        return () => {
            meta.remove();
            document.title = prevTitle;
        };
    }, []);

    return (
        <AuthProvider>
            <ToastProvider>
                <Routes>
                    <Route path="login" element={<Login />} />
                    <Route element={<RequireAuth />}>
                        <Route element={<AdminLayout />}>
                            <Route index element={<Overview />} />
                            <Route path="inquiries" element={<Inquiries />} />
                            <Route path="reviews" element={<Reviews />} />
                            <Route path="pages" element={<EditorProvider />}>
                                <Route index element={<PagesList />} />
                                <Route path=":groupId" element={<PageEditor />} />
                            </Route>
                            <Route path="media" element={<MediaLibrary />} />
                            <Route path="users" element={<Users />} />
                            <Route path="account" element={<Account />} />
                        </Route>
                    </Route>
                    <Route path="*" element={<Navigate to="/admin" replace />} />
                </Routes>
            </ToastProvider>
        </AuthProvider>
    );
};

export default AdminApp;
