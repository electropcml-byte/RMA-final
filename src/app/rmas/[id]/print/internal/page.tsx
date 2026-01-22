
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';

export default async function PrintInternalRemito({ params }: { params: { id: string } }) {
    const { id } = await params;
    const rma = await prisma.rMA.findUnique({
        where: { id },
        include: { store: true, supplier: true }
    });

    if (!rma) notFound();

    return (
        <div className="p-8 max-w-[210mm] mx-auto bg-white text-black font-sans">
            <div className="flex justify-between items-start border-b-2 border-black pb-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold uppercase tracking-wide">Remito Interno de Devolución</h1>
                    <p className="text-sm mt-1">RMA ID: <span className="font-mono font-bold text-lg">{rma.id}</span></p>
                </div>
                <div className="text-right">
                    <h2 className="text-xl font-bold">{rma.store.name}</h2>
                    <p className="text-sm text-gray-600">Sucursal: {rma.store.code}</p>
                    <p className="text-sm mt-2">Fecha: {new Date().toLocaleDateString()}</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-8">
                <div className="border p-4 rounded-sm">
                    <h3 className="font-bold border-b pb-2 mb-2">Producto</h3>
                    <div className="space-y-1 text-sm">
                        <p><span className="font-semibold">Modelo:</span> {rma.productName}</p>
                        <p><span className="font-semibold">S/N:</span> {rma.serialNumber || 'N/A'}</p>
                        <p><span className="font-semibold">Compra Orig:</span> {rma.purchaseDate?.toLocaleDateString()}</p>
                        <p><span className="font-semibold">Factura:</span> {rma.invoiceNumber}</p>
                    </div>
                </div>
                <div className="border p-4 rounded-sm">
                    <h3 className="font-bold border-b pb-2 mb-2">Origen / Proveedor</h3>
                    <div className="space-y-1 text-sm">
                        <p><span className="font-semibold">Tipo:</span> {rma.type}</p>
                        {rma.type === 'CUSTOMER' && (
                            <p><span className="font-semibold">Cliente:</span> {rma.customerName}</p>
                        )}
                        <p><span className="font-semibold">Titular Compra:</span> {rma.legalEntity}</p>
                        {rma.supplier && (
                            <p><span className="font-semibold">Proveedor:</span> {rma.supplier.name}</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="mb-8">
                <h3 className="font-bold border-b pb-2 mb-2">Descripción de la Falla</h3>
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-sm min-h-[100px]">
                    {rma.faultDescription}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12 pt-8 border-t border-dashed border-gray-400">
                <div className="text-center">
                    <div className="h-16 border-b border-black w-2/3 mx-auto mb-2"></div>
                    <p className="text-sm font-semibold">Firma del Responsable (Local)</p>
                </div>
                <div className="text-center">
                    <div className="h-16 border-b border-black w-2/3 mx-auto mb-2"></div>
                    <p className="text-sm font-semibold">Firma Recepción (Administración/Prov)</p>
                </div>
            </div>

            <style>{`
        @media print {
            body { -webkit-print-color-adjust: exact; }
            @page { margin: 2cm; }
        }
      `}</style>
        </div>
    );
}
