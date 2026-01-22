import { prisma } from '@/lib/prisma';
import NewNCForm from './form';

export default async function NewNCPage() {
    const suppliers = await prisma.supplier.findMany({ orderBy: { name: 'asc' } });
    const pendingRmas = await prisma.rMA.findMany({
        where: { status: { not: 'CERRADO' } }, // Simple filter for now
        select: { id: true, productName: true, serialNumber: true }
    });

    return <NewNCForm suppliers={suppliers} pendingRmas={pendingRmas} />;
}
