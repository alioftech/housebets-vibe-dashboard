'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Target, Layers, ChevronsLeft, ChevronsRight, X, Crown } from 'lucide-react';

// Brand Logo Component
const BrandLogo = ({ className = "w-full h-full" }: { className?: string }) => (
    <div className={`${className} flex items-center justify-center`}>
        <Crown size={28} strokeWidth={2.5} />
    </div>
);

interface SidebarProps {
    collapsed: boolean;
    setCollapsed: (v: boolean) => void;
    mobileOpen?: boolean;
    setMobileOpen?: (v: boolean) => void;
}

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }: SidebarProps) {
    const pathname = usePathname();

    // Keyboard shortcut for toggle
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'b') {
                e.preventDefault();
                setCollapsed(!collapsed);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [collapsed, setCollapsed]);

    const navItems = [
        { name: 'Command Center', href: '/', icon: LayoutDashboard },
        { name: 'Strategy Core', href: '/strategy', icon: Target },
        { name: 'Asset Vault', href: '/gallery', icon: Layers },
    ];

    const isActive = (href: string) => {
        if (href === '/') {
            return pathname === '/' || pathname === '';
        }
        return pathname?.startsWith(href);
    };

    return (
        <>
            {/* Mobile Backdrop */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 md:hidden backdrop-blur-sm transition-opacity"
                    onClick={() => setMobileOpen?.(false)}
                />
            )}

            <aside
                className={`
                    fixed left-0 top-0 h-screen bg-bg-primary border-r border-border-color
                    transition-all duration-300 ease-in-out z-50 flex flex-col
                    w-64 md:w-auto
                    ${collapsed ? 'md:w-20' : 'md:w-64'}
                    ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                `}
            >
                {/* Header */}
                <div className={`py-6 px-4 mb-2 flex flex-col items-center relative ${collapsed ? 'px-2' : ''}`}>
                    {/* Mobile Close Button */}
                    <div className="md:hidden absolute top-4 right-4">
                        <button
                            onClick={() => setMobileOpen?.(false)}
                            className="p-1 text-accent-primary hover:bg-bg-secondary rounded-lg"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <Link href="/" className={`block relative group mx-auto ${collapsed ? 'w-10 h-10' : 'w-12 h-12'}`} onClick={() => setMobileOpen?.(false)}>
                        <div className="absolute inset-0 bg-accent-secondary rounded-full transition-transform group-hover:scale-105 shadow-md"></div>
                        <div className="absolute inset-0 p-2.5 text-text-primary flex items-center justify-center">
                            <BrandLogo />
                        </div>
                    </Link>

                    <div className={`text-center mt-3 ${collapsed ? 'md:hidden' : ''} ${!mobileOpen && collapsed ? 'hidden' : 'block'}`}>
                        <h1 className="font-sans font-bold text-base text-text-primary leading-tight">
                            Housebets
                        </h1>
                        <p className="text-[10px] text-accent-primary font-semibold uppercase tracking-widest mt-1 opacity-80">
                            VIP Dashboard
                        </p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 space-y-2">
                    {navItems.map((item) => {
                        const active = isActive(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen?.(false)}
                                className={`
                                    relative flex items-center gap-3 px-3 py-3.5 rounded-xl transition-all duration-200 group
                                    ${collapsed ? 'md:justify-center' : ''}
                                    ${active
                                        ? 'bg-bg-secondary text-text-primary shadow-sm ring-1 ring-border-color'
                                        : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'
                                    }
                                `}
                                title={collapsed ? item.name : undefined}
                            >
                                {active && (!collapsed || mobileOpen) && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-accent-primary rounded-r-full"></div>
                                )}

                                <div className={`
                                    shrink-0 transition-colors
                                    ${active ? 'text-accent-primary' : 'text-text-secondary group-hover:text-accent-primary'}
                                `}>
                                    <item.icon size={22} strokeWidth={active ? 2.5 : 2} />
                                </div>

                                <span className={`font-medium tracking-tight ${active ? 'font-semibold' : ''} ${collapsed ? 'md:hidden' : ''}`}>
                                    {item.name}
                                </span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Actions */}
                <div className="p-3 border-t border-border-color bg-bg-primary space-y-2">
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className={`
                            w-full items-center gap-3 px-3 py-2 rounded-lg text-text-secondary hover:text-accent-primary hover:bg-bg-secondary transition-all
                            hidden md:flex
                            ${collapsed ? 'justify-center' : ''}
                        `}
                        title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
                    >
                        <div className="shrink-0">
                            {collapsed ? <ChevronsRight size={20} /> : <ChevronsLeft size={20} />}
                        </div>
                        {!collapsed && <span className="text-sm font-medium">Collapse View</span>}
                    </button>

                    <div className={`flex items-center gap-3 p-2 rounded-xl transition-all ${collapsed ? 'md:justify-center' : ''}`}>
                        <div className="relative">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-text-primary font-bold text-xs shrink-0 shadow-sm ring-2 ring-bg-primary">
                                HB
                            </div>
                            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success border-2 border-bg-primary rounded-full"></div>
                        </div>
                        <div className={`overflow-hidden min-w-0 flex-1 ${collapsed ? 'md:hidden' : ''}`}>
                            <div className="text-sm font-bold text-text-primary truncate leading-tight">House Boss</div>
                            <div className="text-[10px] text-accent-primary font-medium truncate flex items-center gap-1">
                                <span className="w-1 h-1 rounded-full bg-accent-primary"></span>
                                Online
                            </div>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
