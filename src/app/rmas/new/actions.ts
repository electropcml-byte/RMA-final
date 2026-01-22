'use server';

import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';

export async function createRMA(formData: FormData) {
    const storeId = parseInt(formData.get('storeId') as string);
    const type = formData.get('type') as string;
    const productName = formData.get('productName') as string;
    const serialNumber = formData.get('serialNumber') as string;
    const faultDescription = formData.get('faultDescription') as string;

    // New Fields
    const customerName = formData.get('customerName') as string | null;
    const customerContact = formData.get('customerContact') as string | null;
    const invoiceNumber = formData.get('invoiceNumber') as string;
    const legalEntity = formData.get('legalEntity') as string;
    const purchaseDateRaw = formData.get('purchaseDate') as string;
    const purchaseDate = purchaseDateRaw ? new Date(purchaseDateRaw) : null;

    await prisma.rMA.create({
        data: {
            type,
            storeId,
            productName,
            serialNumber,
            faultDescription,
            customerName,
            customerContact,
            invoiceNumber,
            legalEntity,
            purchaseDate,
            status: 'PENDING',
            events: {
                create: {
                    description: `RMA Created (${type})`,
                },
            },
            // You might default supplierId here if you had logic to lookup supplier by name
            // or add a supplier dropdown to the form.
        },
    });

    redirect('/rmas');
}
