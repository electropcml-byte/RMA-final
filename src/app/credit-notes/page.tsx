import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus, DollarSign } from 'lucide-react';

export default async function CreditNotesList() {
    const creditNotes = await prisma.creditNote.findMany({
        include: { supplier: true, rma: true },
        orderBy: { date: 'desc' }
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-white">Credit Notes</h2>
                    <p className="text-slate-400">Track and reconcile supplier credits.</p>
                </div>
                <Link
                    href="/credit-notes/new"
                    className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
                >
                    <Plus className="h-4 w-4" />
                    Register NC
                </Link>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 shadow-sm overflow-hidden">
                <table className="min-w-full divide-y divide-slate-800">
                    <thead className="bg-slate-950">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Supplier</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Original Invoice</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">RMA Ref</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="bg-slate-900 divide-y divide-slate-800">
                        {creditNotes.map((nc) => (
                            <tr key={nc.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">
                                    {nc.date.toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                    {nc.supplier.name}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                                    {nc.originalInvoice || '-'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-400">
                                    {nc.rma ? (
                                        <Link href={`/rmas/${nc.rma.id}`} className="hover:underline">
                                            {nc.rma.productName}
                                        </Link>
                                    ) : '-'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-mono font-bold text-green-400">
                                    ${nc.amount.toFixed(2)}
                                </td>
                            </tr>
                        ))}
                        {creditNotes.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                                    No credit notes found. Register one to track balances.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
