import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "Merit. - Store Dashboard",
    description: "Merit. - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
