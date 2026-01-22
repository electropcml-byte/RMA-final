
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';

export default async function PrintCustomerRemito({ params }: { params: { id: string } }) {
    const { id } = await params;
    const rma = await prisma.rMA.findUnique({
        where: { id },
        include: { store: true }
    });

    if (!rma || rma.type !== 'CUSTOMER') notFound();

    return (
        <div className="p-8 max-w-[210mm] mx-auto bg-white text-black font-sans">
            <div className="flex justify-between items-start border-b-2 border-black pb-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold uppercase tracking-wide">Constancia de Entrega</h1>
                    <p className="text-sm mt-1">Devoluci&oacute;n de Garant&iacute;a</p>
                </div>
                <div className="text-right">
                    <h2 className="text-xl font-bold">{rma.store.name}</h2>
                    <p className="text-sm text-gray-600">Sucursal: {rma.store.code}</p>
                    <p className="text-sm mt-2">Fecha: {new Date().toLocaleDateString()}</p>
                </div>
            </div>

            <div className="mb-6">
                <p className="text-lg">
                    Recib&iacute; de <span className="font-bold">{rma.store.name}</span> el siguiente producto en concepto de cumplimiento de garant&iacute;a.
                </p>
            </div>

            <div className="border border-black mb-8">
                <div className="grid grid-cols-12 border-b border-black font-bold bg-gray-100 p-2">
                    <div className="col-span-8">Detalle / Producto</div>
                    <div className="col-span-4">N&uacute;mero de Serie</div>
                </div>

                {/* Original Product Row */}
                <div className="grid grid-cols-12 p-3 border-b border-gray-300">
                    <div className="col-span-8">
                        <span className="text-xs text-gray-500 block uppercase">Producto Original (Ingresado)</span>
                        {rma.productName}
                    </div>
                    <div className="col-span-4 flex items-center">{rma.serialNumber || 'N/A'}</div>
                </div>

                {/* Replacement Product Row */}
                <div className="grid grid-cols-12 p-3 bg-blue-50">
                    <div className="col-span-8">
                        <span className="text-xs text-blue-600 block uppercase font-bold">Producto Entregado (Reemplazo/Reparado)</span>
                        {rma.replacementSpec || rma.productName + ' (Reparado)'}
                    </div>
                    <div className="col-span-4 flex items-center font-bold">
                        {rma.replacementSn || rma.serialNumber}
                    </div>
                </div>
            </div>

            <div className="mb-8 border p-4 rounded-sm">
                <h3 className="font-bold border-b pb-2 mb-2">Datos del Cliente</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <p><span className="font-semibold">Nombre:</span> {rma.customerName}</p>
                    <p><span className="font-semibold">Contacto:</span> {rma.customerContact}</p>
                    <p><span className="font-semibold">RMA ID:</span> {rma.id}</p>
                    <p><span className="font-semibold">Resoluci&oacute;n:</span> {rma.resolution || 'N/A'}</p>
                </div>
            </div>

            <div className="mt-16 text-center">
                <p className="mb-12 text-justify text-sm text-gray-600">
                    Al firmar el presente documento, el cliente declara recibir el producto detallado en perfectas condiciones de funcionamiento y estética, aceptando la resolución de la garantía otorgada.
                </p>
                <div className="flex justify-center gap-16">
                    <div className="text-center w-64">
                        <div className="h-px bg-black mb-2"></div>
                        <p className="text-sm font-semibold">Firma del Cliente</p>
                        <p className="text-xs text-gray-500">Aclaración y DNI</p>
                    </div>
                    <div className="text-center w-64">
                        <div className="h-px bg-black mb-2"></div>
                        <p className="text-sm font-semibold">Firma Responsable Local</p>
                    </div>
                </div>
            </div>

        </div>
    );
}
