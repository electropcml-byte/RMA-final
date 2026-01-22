import { prisma } from '@/lib/prisma';

export default async function ReportsPage() {
    const totalRmas = await prisma.rMA.count();
    const resolvedRmas = await prisma.rMA.count({ where: { status: 'RESOLVED' } });
    const pendingRmas = await prisma.rMA.count({ where: { status: { not: 'RESOLVED' } } });

    // Group by Supplier
    const bySupplier = await prisma.rMA.groupBy({
        by: ['supplierId'],
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
        take: 5
    });

    const enrichedSuppliers = await Promise.all(bySupplier.map(async (item) => {
        if (!item.supplierId) return { name: 'Unknown', count: item._count.id };
        const s = await prisma.supplier.findUnique({ where: { id: item.supplierId } });
        return { name: s?.name || 'Unknown', count: item._count.id };
    }));

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">Reports</h2>
                <p className="text-slate-400">System statistics and performance metrics.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="dark-card p-6 text-center">
                    <p className="text-4xl font-bold text-white">{totalRmas}</p>
                    <p className="text-sm text-slate-500 mt-2">Total RMAs</p>
                </div>
                <div className="dark-card p-6 text-center">
                    <p className="text-4xl font-bold text-green-400">{resolvedRmas}</p>
                    <p className="text-sm text-slate-500 mt-2">Resolved</p>
                </div>
                <div className="dark-card p-6 text-center">
                    <p className="text-4xl font-bold text-yellow-400">{pendingRmas}</p>
                    <p className="text-sm text-slate-500 mt-2">Pending / Active</p>
                </div>
            </div>

            <div className="dark-card p-6">
                <h3 className="text-lg font-medium text-white mb-4">Top Suppliers by RMA Volume</h3>
                <div className="space-y-4">
                    {enrichedSuppliers.map((s, idx) => (
                        <div key={idx} className="flex items-center justify-between border-b border-slate-800 pb-2 last:border-0">
                            <span className="text-slate-300">{s.name}</span>
                            <span className="font-mono text-white font-bold">{s.count}</span>
                        </div>
                    ))}
                    {enrichedSuppliers.length === 0 && (
                        <p className="text-slate-500 text-sm">No data available.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
