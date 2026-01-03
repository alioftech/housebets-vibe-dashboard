'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from '@/components/ui/Sidebar';
import { useBrand } from '@/lib/brand-context';

export function DashboardShell({ children }: { children: React.ReactNode }) {
    const [collapsed, setCollapsed] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { activeBrand } = useBrand();

    return (
        <div className="flex min-h-screen relative bg-bg-primary">
            {/* Mobile Header Trigger */}
            <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-bg-primary/80 backdrop-blur-md border-b border-border-color z-40 flex items-center px-4 justify-between">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setMobileOpen(true)}
                        className="p-2 -ml-2 text-accent-primary hover:bg-bg-secondary rounded-lg transition-colors"
                    >
                        <Menu size={24} />
                    </button>
                    <span className="font-sans font-bold text-lg text-text-primary capitalize">{activeBrand.id.replace(/-/g, ' ')}</span>
                </div>
            </div>

            <Sidebar
                collapsed={collapsed}
                setCollapsed={setCollapsed}
                mobileOpen={mobileOpen}
                setMobileOpen={setMobileOpen}
            />

            <main
                className={`flex-1 md:transition-all md:duration-300 ${collapsed ? 'md:pl-20' : 'md:pl-64'} px-4 py-8 pt-20 md:p-8 md:pt-8 text-text-primary`}
            >
                {children}
            </main>
        </div>
    );
}
