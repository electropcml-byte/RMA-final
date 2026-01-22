import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const stores = [
    { code: '490', name: 'ELECTROPC' },
    { code: '488', name: 'COMPUMAX' },
    { code: '491', name: 'ASTROHARD' },
    { code: '405', name: 'MULTIPLO' },
    { code: '404', name: 'COMPUMAR' },
    { code: '402', name: 'HARDMASTER' },
]

async function main() {
    console.log('Start seeding ...')
    for (const store of stores) {
        const s = await prisma.store.upsert({
            where: { code: store.code },
            update: {},
            create: {
                code: store.code,
                name: store.name,
            },
        })
        console.log(`Created store with id: ${s.id}`)
    }
    console.log('Seeding finished.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
