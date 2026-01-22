import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus, ExternalLink, Phone, Mail, FileText } from 'lucide-react';

export default async function SupplierList() {
    const suppliers = await prisma.supplier.findMany({
        include: {
            _count: { select: { rmas: true } }
        },
        orderBy: { name: 'asc' }
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-white">Suppliers</h2>
                    <p className="text-slate-400">Manage suppliers and warranty processes.</p>
                </div>
                <Link
                    href="/suppliers/new"
                    className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
                >
                    <Plus className="h-4 w-4" />
                    Add Supplier
                </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {suppliers.map((supplier) => (
                    <div key={supplier.id} className="dark-card p-6 flex flex-col justify-between hover:border-slate-700 transition-colors">
                        <div>
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="font-mono text-sm bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded border border-slate-700">
                                        {supplier.code}
                                    </span>
                                    <h3 className="text-lg font-semibold text-white truncate">{supplier.name}</h3>
                                </div>
                                <span className="inline-flex items-center rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                                    {supplier._count.rmas} RMAs
                                </span>
                            </div>

                            <div className="mt-4 space-y-2">
                                {supplier.email ? (
                                    <div className="flex items-center gap-2 text-sm text-slate-400">
                                        <Mail className="h-4 w-4 text-slate-500" />
                                        <a href={`mailto:${supplier.email}`} className="hover:text-blue-400 truncate">
                                            {supplier.email}
                                        </a>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2 text-sm text-slate-600">
                                        <Mail className="h-4 w-4 opacity-50" />
                                        <span>No email</span>
                                    </div>
                                )}
                                {supplier.phone ? (
                                    <div className="flex items-center gap-2 text-sm text-slate-400">
                                        <Phone className="h-4 w-4 text-slate-500" />
                                        <span>{supplier.phone}</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2 text-sm text-slate-600">
                                        <Phone className="h-4 w-4 opacity-50" />
                                        <span>No phone</span>
                                    </div>
                                )}
                            </div>

                            {(supplier.warrantyInfo || supplier.documentation) && (
                                <div className="mt-4 p-3 bg-slate-950 rounded border border-slate-800 space-y-2">
                                    {supplier.warrantyInfo && (
                                        <div>
                                            <p className="text-xs font-semibold text-slate-500 uppercase mb-0.5">Process</p>
                                            <p className="text-sm text-slate-300 line-clamp-2">{supplier.warrantyInfo}</p>
                                        </div>
                                    )}
                                    {supplier.documentation && (
                                        <div>
                                            <p className="text-xs font-semibold text-slate-500 uppercase mb-0.5 flex items-center gap-1">
                                                <FileText className="h-3 w-3" /> Docs
                                            </p>
                                            <p className="text-sm text-slate-300 line-clamp-1">{supplier.documentation}</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
                            <Link
                                href={`/suppliers/${supplier.id}`}
                                className="text-sm font-medium text-blue-500 hover:text-blue-400 flex items-center gap-1"
                            >
                                Edit Details <ExternalLink className="h-3 w-3" />
                            </Link>
                        </div>
                    </div>
                ))}
                {suppliers.length === 0 && (
                    <div className="col-span-full text-center py-12 text-slate-500 dark-card">
                        No suppliers found. Visit /api/seed-suppliers to import catalog.
                    </div>
                )}
            </div>
        </div>
    );
}
