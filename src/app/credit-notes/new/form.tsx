'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { createCreditNote } from '../actions';
import { Loader2 } from 'lucide-react';

interface Supplier {
    id: number;
    name: string;
}

interface RMA {
    id: string;
    productName: string;
    serialNumber: string | null;
}

export default function NewNCForm({ suppliers, pendingRmas }: { suppliers: Supplier[], pendingRmas: RMA[] }) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    async function handleSubmit(formData: FormData) {
        startTransition(async () => {
            await createCreditNote(formData);
        });
    }

    return (
        <div className="max-w-xl mx-auto space-y-8">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">Register Credit Note</h2>
                <p className="text-slate-400">Record a credit note from a supplier.</p>
            </div>

            <form action={handleSubmit} className="space-y-6 dark-card p-6">

                <div className="space-y-2">
                    <label className="dark-label">Supplier</label>
                    <select name="supplierId" required className="dark-input bg-slate-950">
                        <option value="">Select supplier</option>
                        {suppliers.map(s => (
                            <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="dark-label">Amount ($)</label>
                        <input type="number" step="0.01" name="amount" required className="dark-input" />
                    </div>
                    <div className="space-y-2">
                        <label className="dark-label">Original Invoice #</label>
                        <input type="text" name="originalInvoice" required className="dark-input" />
                    </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-slate-800">
                    <label className="dark-label">Link to RMA (Optional)</label>
                    <p className="text-xs text-slate-500 mb-2">If this NC resolves a specific pending RMA, select it here.</p>
                    <select name="rmaId" className="dark-input bg-slate-950">
                        <option value="">None / General Balance</option>
                        {pendingRmas.map(r => (
                            <option key={r.id} value={r.id}>
                                {r.productName} ({r.serialNumber})
                            </option>
                        ))}
                    </select>
                </div>


                <div className="flex justify-end gap-3 pt-4 border-t border-slate-700">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="rounded-md bg-transparent px-3 py-2 text-sm font-semibold text-slate-300 shadow-sm ring-1 ring-inset ring-slate-600 hover:bg-slate-800"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isPending}
                        className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 disabled:bg-blue-400"
                    >
                        {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                        Register NC
                    </button>
                </div>
            </form>
        </div>
    );
}
