import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

const stores = [
    { code: '490', name: 'ELECTROPC' },
    { code: '488', name: 'COMPUMAX' },
    { code: '491', name: 'ASTROHARD' },
    { code: '405', name: 'MULTIPLO' },
    { code: '404', name: 'COMPUMAR' },
    { code: '402', name: 'HARDMASTER' },
];

export async function GET() {
    try {
        for (const store of stores) {
            await prisma.store.upsert({
                where: { code: store.code },
                update: {},
                create: {
                    code: store.code,
                    name: store.name,
                },
            });
        }
        return NextResponse.json({ message: 'Seeding finished' });
    } catch (error) {
        return NextResponse.json({ error: String(error) }, { status: 500 });
    }
}
