import { prisma } from '@/lib/prisma';
import NewRMAForm from './form';

export default async function NewRMAPage() {
    const stores = await prisma.store.findMany();

    return <NewRMAForm stores={stores} />;
}
