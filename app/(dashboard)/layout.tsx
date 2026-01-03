import { BrandProvider } from '@/lib/brand-context';
import { DashboardShell } from '@/components/DashboardShell';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <BrandProvider>
            <DashboardShell>
                {children}
            </DashboardShell>
        </BrandProvider>
    );
}
