import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { Clock, Printer, CheckCircle, Package } from 'lucide-react';
import { clsx } from 'clsx';
import Link from 'next/link';
import { resolveRMA } from '../resolve-action';

interface PageProps {
    params: { id: string };
}

export default async function RMADetailPage(props: PageProps) {
    const { id } = await props.params;

    const rma = await prisma.rMA.findUnique({
        where: { id },
        include: {
            store: true,
            supplier: true,
            events: {
                orderBy: { date: 'desc' }
            }
        }
    });

    if (!rma) {
        notFound();
    }

    const isResolved = rma.status === 'RESOLVED';

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-white">RMA Details</h2>
                    <p className="text-slate-400">Tracking ID: <span className="font-mono bg-slate-800 px-1 rounded">{rma.id}</span></p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <Link
                        href={`/rmas/${rma.id}/print/internal`}
                        target="_blank"
                        className="inline-flex items-center gap-2 rounded-md bg-slate-800 px-3 py-2 text-sm font-medium text-slate-200 shadow-sm ring-1 ring-inset ring-slate-700 hover:bg-slate-700"
                    >
                        <Printer className="h-4 w-4" />
                        Interno
                    </Link>
                    {rma.type === 'CUSTOMER' && (
                        <Link
                            href={`/rmas/${rma.id}/print/customer`}
                            target="_blank"
                            className="inline-flex items-center gap-2 rounded-md bg-slate-800 px-3 py-2 text-sm font-medium text-slate-200 shadow-sm ring-1 ring-inset ring-slate-700 hover:bg-slate-700"
                        >
                            <Printer className="h-4 w-4" />
                            Cliente
                        </Link>
                    )}
                    <span className={clsx(
                        "inline-flex items-center rounded-full px-3 py-1 text-sm font-medium",
                        isResolved ? "bg-green-900/40 text-green-400 border border-green-800" : "bg-blue-900/40 text-blue-400 border border-blue-800"
                    )}>
                        {rma.status}
                    </span>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Main Info Column */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="dark-card p-6">
                            <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                                <Package className="h-5 w-5 text-slate-400" />
                                Product Info
                            </h3>
                            <dl className="space-y-3">
                                <div>
                                    <dt className="text-xs uppercase text-slate-500 font-semibold">Product Name</dt>
                                    <dd className="text-sm font-medium text-slate-200">{rma.productName}</dd>
                                </div>
                                <div>
                                    <dt className="text-xs uppercase text-slate-500 font-semibold">Serial Number</dt>
                                    <dd className="text-sm font-medium text-slate-200">{rma.serialNumber || 'N/A'}</dd>
                                </div>
                                <div>
                                    <dt className="text-xs uppercase text-slate-500 font-semibold">Fault Description</dt>
                                    <dd className="text-sm text-slate-200 bg-red-900/20 p-2 rounded border border-red-900/50 mt-1">{rma.faultDescription}</dd>
                                </div>
                            </dl>
                        </div>

                        <div className="dark-card p-6">
                            <h3 className="text-lg font-medium text-white mb-4">Origin & Data</h3>
                            <dl className="space-y-3">
                                <div>
                                    <dt className="text-xs uppercase text-slate-500 font-semibold">RMA Type</dt>
                                    <dd className="text-sm font-medium text-slate-200">{rma.type}</dd>
                                </div>
                                {rma.type === 'CUSTOMER' && (
                                    <>
                                        <div>
                                            <dt className="text-xs uppercase text-slate-500 font-semibold">Customer Name</dt>
                                            <dd className="text-sm font-medium text-slate-200">{rma.customerName}</dd>
                                        </div>
                                        <div>
                                            <dt className="text-xs uppercase text-slate-500 font-semibold">Contact</dt>
                                            <dd className="text-sm font-medium text-slate-200">{rma.customerContact}</dd>
                                        </div>
                                    </>
                                )}
                                <div className="pt-2 border-t border-slate-700 mt-2">
                                    <dt className="text-xs uppercase text-slate-500 font-semibold">Legal Entity (Purchase)</dt>
                                    <dd className="text-sm font-medium text-slate-200">{rma.legalEntity}</dd>
                                </div>
                                <div>
                                    <dt className="text-xs uppercase text-slate-500 font-semibold">Invoice #</dt>
                                    <dd className="text-sm font-medium text-slate-200">{rma.invoiceNumber}</dd>
                                </div>
                                <div>
                                    <dt className="text-xs uppercase text-slate-500 font-semibold">Purchase Date</dt>
                                    <dd className="text-sm font-medium text-slate-200">{rma.purchaseDate?.toLocaleDateString()}</dd>
                                </div>
                            </dl>
                        </div>
                    </div>

                    {/* Supplier Resolution Section */}
                    {!isResolved && (
                        <div className="rounded-xl border border-blue-900/50 bg-blue-950/20 p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-blue-400 mb-4 flex items-center gap-2">
                                <CheckCircle className="h-5 w-5" />
                                Process Resolution
                            </h3>
                            <form action={resolveRMA} className="space-y-4">
                                <input type="hidden" name="id" value={rma.id} />

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="dark-label text-blue-300 mb-1">Resolution Type</label>
                                        <select name="resolution" required className="dark-input border-blue-900/50 focus:ring-blue-500 bg-slate-900">
                                            <option value="EXCHANGE" className="bg-slate-900">Product Exchange</option>
                                            <option value="REPAIR" className="bg-slate-900">Product Repaired</option>
                                            <option value="CREDIT_NOTE" className="bg-slate-900">Credit Note</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="dark-label text-blue-300 mb-1">New Serial Number</label>
                                        <input type="text" name="replacementSn" placeholder="If applicable" className="dark-input border-blue-900/50 focus:ring-blue-500" />
                                    </div>
                                </div>
                                <div>
                                    <label className="dark-label text-blue-300 mb-1">Replacement/Swap Details</label>
                                    <input type="text" name="replacementSpec" required placeholder="e.g. Swapped for same model, or SSD Netac -> SSD Patriot" className="dark-input border-blue-900/50 focus:ring-blue-500" />
                                </div>

                                <div className="pt-2">
                                    <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 w-full md:w-auto">
                                        Confirm Resolution & Close RMA
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {isResolved && (
                        <div className="rounded-xl border border-green-900/50 bg-green-950/20 p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-green-400 mb-2 flex items-center gap-2">
                                <CheckCircle className="h-5 w-5" />
                                Resolved
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-green-200">
                                <p><span className="font-semibold text-green-500">Type:</span> {rma.resolution}</p>
                                <p><span className="font-semibold text-green-500">New S/N:</span> {rma.replacementSn || 'N/A'}</p>
                                <p className="md:col-span-2"><span className="font-semibold text-green-500">Details:</span> {rma.replacementSpec}</p>
                            </div>
                        </div>
                    )}

                </div>

                {/* Timeline Column */}
                <div className="space-y-6">
                    <div className="dark-card p-6 sticky top-6">
                        <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                            <Clock className="h-5 w-5 text-slate-400" />
                            Timeline
                        </h3>
                        <div className="flow-root">
                            <ul role="list" className="-mb-8">
                                {rma.events.map((event, eventIdx) => (
                                    <li key={event.id}>
                                        <div className="relative pb-8">
                                            {eventIdx !== rma.events.length - 1 ? (
                                                <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-slate-800" aria-hidden="true" />
                                            ) : null}
                                            <div className="relative flex space-x-3">
                                                <div>
                                                    <span className={clsx(
                                                        'h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-slate-900',
                                                        eventIdx === 0 ? 'bg-blue-600' : 'bg-slate-700'
                                                    )}>
                                                        <Clock className="h-3 w-3 text-white" aria-hidden="true" />
                                                    </span>
                                                </div>
                                                <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                                                    <div>
                                                        <p className="text-xs text-slate-400">
                                                            {event.description}
                                                        </p>
                                                    </div>
                                                    <div className="whitespace-nowrap text-right text-xs text-slate-500">
                                                        {event.date.toLocaleDateString()}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
