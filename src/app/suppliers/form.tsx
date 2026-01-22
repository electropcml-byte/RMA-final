'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { upsertSupplier } from './actions'; // We will move actions to parent or shared
import { Loader2 } from 'lucide-react';
// Note: In a real structure we might pass the action as prop or import clearly. 
// For now assuming same directory or adjusted path.

interface Supplier {
    id: number;
    code: string;
    name: string;
    email: string | null;
    phone: string | null;
    whatsapp: string | null;
    address: string | null;
    warrantyInfo: string | null;
    documentation: string | null;
    avgTime: number | null;
}

export default function SupplierForm({ supplier }: { supplier?: Supplier }) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    async function handleSubmit(formData: FormData) {
        startTransition(async () => {
            // We need to import the server action. 
            // If this component is in `src/app/suppliers/form.tsx`, we import from `./actions`.
            // Dynamic import or prop passing is better pattern but strict import works for now.
            const { upsertSupplier } = await import('./actions');
            await upsertSupplier(formData);
        });
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                    {supplier ? 'Edit Supplier' : 'New Supplier'}
                </h2>
                <p className="text-slate-400">
                    {supplier ? `Update details for ${supplier.name}` : 'Add a new supplier to the catalog.'}
                </p>
            </div>

            <form action={handleSubmit} className="space-y-6 dark-card p-6">
                {supplier && <input type="hidden" name="id" value={supplier.id} />}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="dark-label">Internal Code</label>
                        <input
                            type="text"
                            name="code"
                            required
                            defaultValue={supplier?.code}
                            placeholder="e.g. 53"
                            className="dark-input font-mono"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="dark-label">Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            defaultValue={supplier?.name}
                            placeholder="e.g. INTERMACO"
                            className="dark-input"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-800 pt-4">
                    <div className="space-y-2">
                        <label className="dark-label">Email</label>
                        <input
                            type="email"
                            name="email"
                            defaultValue={supplier?.email || ''}
                            className="dark-input"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="dark-label">Phone</label>
                        <input
                            type="text"
                            name="phone"
                            defaultValue={supplier?.phone || ''}
                            className="dark-input"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="dark-label">WhatsApp</label>
                        <input
                            type="text"
                            name="whatsapp"
                            defaultValue={supplier?.whatsapp || ''}
                            className="dark-input"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="dark-label">Address</label>
                    <input
                        type="text"
                        name="address"
                        defaultValue={supplier?.address || ''}
                        className="dark-input"
                    />
                </div>

                <div className="space-y-2 border-t border-slate-800 pt-4">
                    <label className="dark-label">Warranty Process Description</label>
                    <textarea
                        name="warrantyInfo"
                        rows={4}
                        defaultValue={supplier?.warrantyInfo || ''}
                        className="dark-input"
                        placeholder="Describe the steps, requirements, or quirks..."
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="dark-label">Required Documentation</label>
                        <input
                            type="text"
                            name="documentation"
                            defaultValue={supplier?.documentation || ''}
                            placeholder="e.g. Web Form, Printed Invoice..."
                            className="dark-input"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="dark-label">Avg. Resolution (Days)</label>
                        <input
                            type="number"
                            name="avgTime"
                            defaultValue={supplier?.avgTime || ''}
                            className="dark-input"
                        />
                    </div>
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
                        {supplier ? 'Update Supplier' : 'Create Supplier'}
                    </button>
                </div>
            </form>
        </div>
    );
}
