import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "Merit. - Admin",
    description: "Merit. - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
