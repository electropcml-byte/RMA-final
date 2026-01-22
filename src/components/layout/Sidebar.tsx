'use client';

import Link from 'next/link';
import { LayoutDashboard, ShoppingBag, Settings, LogOut, Package, DollarSign, BarChart3 } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';

const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'RMAs', href: '/rmas', icon: Package },
    { name: 'Suppliers', href: '/suppliers', icon: ShoppingBag },
    { name: 'Credit Notes', href: '/credit-notes', icon: DollarSign },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-full w-64 flex-col bg-slate-900 text-slate-200 border-r border-slate-800">
            <div className="flex h-16 items-center px-6 border-b border-slate-800">
                <h1 className="text-xl font-bold tracking-tight text-white">RMA System</h1>
            </div>
            <div className="flex flex-1 flex-col truncate px-4 py-4 space-y-2">
                {navigation.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={clsx(
                                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-blue-600 text-white'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            )}
                        >
                            <item.icon className="h-5 w-5" />
                            {item.name}
                        </Link>
                    );
                })}
            </div>
            <div className="p-4 mt-auto border-t border-slate-800">
                <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
                    <LogOut className="h-5 w-5" />
                    Sign Out
                </button>
            </div>
        </div>
    );
}
