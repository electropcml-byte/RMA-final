-- AlterTable
ALTER TABLE "Info" ADD COLUMN "address" TEXT;

-- CreateTable
CREATE TABLE "CreditNote" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "amount" REAL NOT NULL,
    "originalInvoice" TEXT,
    "date" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "supplierId" INTEGER NOT NULL,
    "rmaId" TEXT,
    CONSTRAINT "CreditNote_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Supplier" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "CreditNote_rmaId_fkey" FOREIGN KEY ("rmaId") REFERENCES "RMA" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_RMA" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "type" TEXT NOT NULL DEFAULT 'CUSTOMER',
    "storeId" INTEGER NOT NULL,
    "customerName" TEXT,
    "customerContact" TEXT,
    "supplierId" INTEGER,
    "productName" TEXT NOT NULL,
    "serialNumber" TEXT,
    "faultDescription" TEXT NOT NULL,
    "purchaseDate" DATETIME,
    "invoiceNumber" TEXT,
    "legalEntity" TEXT,
    "status" TEXT NOT NULL DEFAULT 'INGRESADO',
    "resolution" TEXT,
    "resolutionDate" DATETIME,
    "sentDate" DATETIME,
    "replacementSpec" TEXT,
    "replacementSn" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "RMA_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "Store" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "RMA_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Supplier" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_RMA" ("createdAt", "customerContact", "customerName", "faultDescription", "id", "invoiceNumber", "legalEntity", "productName", "purchaseDate", "replacementSn", "replacementSpec", "resolution", "serialNumber", "status", "storeId", "supplierId", "type", "updatedAt") SELECT "createdAt", "customerContact", "customerName", "faultDescription", "id", "invoiceNumber", "legalEntity", "productName", "purchaseDate", "replacementSn", "replacementSpec", "resolution", "serialNumber", "status", "storeId", "supplierId", "type", "updatedAt" FROM "RMA";
DROP TABLE "RMA";
ALTER TABLE "new_RMA" RENAME TO "RMA";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "CreditNote_rmaId_key" ON "CreditNote"("rmaId");
