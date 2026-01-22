'use server';

import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';

export async function createCreditNote(formData: FormData) {
    const supplierId = parseInt(formData.get('supplierId') as string);
    const amount = parseFloat(formData.get('amount') as string);
    const originalInvoice = formData.get('originalInvoice') as string;
    const rmaId = formData.get('rmaId') as string || undefined;

    await prisma.creditNote.create({
        data: {
            supplierId,
            amount,
            originalInvoice,
            rmaId: rmaId || undefined,
        }
    });

    // If linked to an RMA, update its status
    if (rmaId) {
        await prisma.rMA.update({
            where: { id: rmaId },
            data: {
                status: 'NC_EMITIDA',
                resolution: 'CREDIT_NOTE',
                events: {
                    create: { description: `Credit Note issued: $${amount}` }
                }
            }
        });
    }

    redirect('/credit-notes');
}
