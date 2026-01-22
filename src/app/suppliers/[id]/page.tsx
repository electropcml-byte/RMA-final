import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import SupplierForm from '../form';

interface PageProps {
    params: { id: string };
}

export default async function EditSupplierPage({ params }: PageProps) {
    const id = parseInt((await params).id);
    const supplier = await prisma.supplier.findUnique({
        where: { id }
    });

    if (!supplier) notFound();

    return <SupplierForm supplier={supplier} />;
}
