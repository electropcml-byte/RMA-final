'use server';

import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';

export async function upsertSupplier(formData: FormData) {
    const id = formData.get('id') ? parseInt(formData.get('id') as string) : null;
    const code = formData.get('code') as string;
    const name = formData.get('name') as string;
    const email = formData.get('email') as string || null;
    const phone = formData.get('phone') as string || null;
    const whatsapp = formData.get('whatsapp') as string || null;
    const address = formData.get('address') as string || null;
    const warrantyInfo = formData.get('warrantyInfo') as string || null;
    const documentation = formData.get('documentation') as string || null;
    const avgTime = formData.get('avgTime') ? parseInt(formData.get('avgTime') as string) : null;

    const data = {
        code,
        name,
        email,
        phone,
        whatsapp,
        address,
        warrantyInfo,
        documentation,
        avgTime
    };

    if (id) {
        await prisma.supplier.update({
            where: { id },
            data
        });
    } else {
        await prisma.supplier.create({
            data
        });
    }

    redirect('/suppliers');
}
