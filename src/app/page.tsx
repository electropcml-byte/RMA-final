import { prisma } from '@/lib/prisma';
import {
  Users,
  Package,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { clsx } from 'clsx';
import Link from 'next/link';

export default async function Dashboard() {
  const storeCount = await prisma.store.count();
  const rmaCount = await prisma.rMA.count();
  const pendingRmas = await prisma.rMA.count({
    where: { status: 'PENDING' }
  });

  const stats = [
    {
      name: 'Total Stores',
      value: storeCount,
      icon: Users,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500',
    },
    {
      name: 'Total RMAs',
      value: rmaCount,
      icon: Package,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500',
    },
    {
      name: 'Pending Actions',
      value: pendingRmas,
      icon: AlertCircle,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500',
    },
    {
      name: 'Resolved',
      value: await prisma.rMA.count({ where: { status: 'RESOLVED' } }),
      icon: CheckCircle2,
      color: 'text-green-400',
      bgColor: 'bg-green-500',
    },
  ];

  const recentRmas = await prisma.rMA.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: { store: true }
  });

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white">Dashboard</h2>
        <p className="text-slate-400 mt-2">
          Overview of RMA status across all {storeCount} stores.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="dark-card p-6"
          >
            <div className="flex items-center gap-4">
              <div className={clsx("p-3 rounded-lg bg-opacity-10", stat.bgColor.replace('bg-', 'bg-opacity-20 bg-'))}>
                <stat.icon className={clsx("h-6 w-6", stat.color)} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">{stat.name}</p>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 dark-card">
          <div className="p-6 border-b border-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-white">Recent RMAs</h3>
              <Link
                href="/rmas"
                className="text-sm font-medium text-blue-500 hover:text-blue-400"
              >
                View all
              </Link>
            </div>
          </div>
          <div className="p-6">
            {recentRmas.length === 0 ? (
              <div className="text-center text-slate-500 py-8">
                No RMAs found. Create one to get started.
              </div>
            ) : (
              <div className="space-y-4">
                {recentRmas.map((rma) => (
                  <div key={rma.id} className="flex items-center justify-between border-b border-slate-800 pb-4 last:border-0 last:pb-0">
                    <div>
                      <p className="font-medium text-slate-200">{rma.productName}</p>
                      <p className="text-sm text-slate-500">{rma.store.name} • {rma.status}</p>
                    </div>
                    <div className="text-sm text-slate-500">
                      {rma.createdAt.toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
