'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function resolveRMA(formData: FormData) {
    const id = formData.get('id') as string;
    const resolution = formData.get('resolution') as string;
    const replacementSpec = formData.get('replacementSpec') as string;
    const replacementSn = formData.get('replacementSn') as string;

    await prisma.rMA.update({
        where: { id },
        data: {
            status: 'RESOLVED',
            resolution,
            replacementSpec,
            replacementSn,
            events: {
                create: {
                    description: `RMA Resolved: ${resolution}`,
                }
            }
        }
    });

    revalidatePath(`/rmas/${id}`);
    redirect(`/rmas/${id}`);
}
