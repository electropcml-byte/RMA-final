'use client';

import { useTransition, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createRMA } from './actions';
import { Loader2 } from 'lucide-react';

interface Store {
    id: number;
    code: string;
    name: string;
}

export default function NewRMAForm({ stores }: { stores: Store[] }) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [rmaType, setRmaType] = useState('CUSTOMER'); // CUSTOMER | STORE

    async function handleSubmit(formData: FormData) {
        startTransition(async () => {
            await createRMA(formData);
        });
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">New RMA</h2>
                <p className="text-slate-400">Create a new Return Merchandise Authorization.</p>
            </div>

            <form action={handleSubmit} className="space-y-6 dark-card p-6">
                {/* Origin Type */}
                <div className="space-y-2">
                    <label className="dark-label">RMA Origin</label>
                    <div className="flex gap-4">
                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="type"
                                value="CUSTOMER"
                                checked={rmaType === 'CUSTOMER'}
                                onChange={(e) => setRmaType(e.target.value)}
                                className="h-4 w-4 text-blue-500 focus:ring-blue-500 border-slate-600 bg-slate-800"
                            />
                            <span className="text-sm text-slate-200">Customer Product</span>
                        </label>
                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="type"
                                value="STORE"
                                checked={rmaType === 'STORE'}
                                onChange={(e) => setRmaType(e.target.value)}
                                className="h-4 w-4 text-blue-500 focus:ring-blue-500 border-slate-600 bg-slate-800"
                            />
                            <span className="text-sm text-slate-200">Store/Internal Product</span>
                        </label>
                    </div>
                </div>

                {/* Dynamic Header Fields */}
                {rmaType === 'CUSTOMER' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-800 p-4 rounded-md border border-slate-700">
                        <div className="space-y-2">
                            <label htmlFor="customerName" className="dark-label">Customer Name</label>
                            <input type="text" name="customerName" id="customerName" required className="dark-input" />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="customerContact" className="dark-label">Contact / Phone</label>
                            <input type="text" name="customerContact" id="customerContact" required className="dark-input" />
                        </div>
                    </div>
                )}

                {/* Global Required Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label htmlFor="storeId" className="dark-label">Store</label>
                        <select
                            name="storeId"
                            id="storeId"
                            required
                            className="dark-input"
                        >
                            <option value="" className="bg-slate-900">Select a store</option>
                            {stores.map((store) => (
                                <option key={store.id} value={store.id} className="bg-slate-900">
                                    {store.code} - {store.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="legalEntity" className="dark-label">Purchased As (Legal Entity)</label>
                        <input type="text" name="legalEntity" id="legalEntity" placeholder="e.g. Consumer or Business Name" className="dark-input" />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="productName" className="dark-label">Product Name / Model</label>
                    <input type="text" name="productName" id="productName" required className="dark-input" placeholder="e.g. GeForce RTX 3060" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <label htmlFor="serialNumber" className="dark-label">Serial Number</label>
                        <input type="text" name="serialNumber" id="serialNumber" className="dark-input" />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="invoiceNumber" className="dark-label">Invoice Number</label>
                        <input type="text" name="invoiceNumber" id="invoiceNumber" required className="dark-input" />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="purchaseDate" className="dark-label">Purchase Date</label>
                        <input type="date" name="purchaseDate" id="purchaseDate" required className="dark-input" />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="faultDescription" className="dark-label">Fault Description</label>
                    <textarea name="faultDescription" id="faultDescription" required rows={4} className="dark-input" placeholder="Describe the failure..." />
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
                        Create RMA
                    </button>
                </div>
            </form>
        </div>
    );
}
