-- AlterTable
ALTER TABLE "Supplier" ADD COLUMN "warrantyInfo" TEXT;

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
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "resolution" TEXT,
    "replacementSpec" TEXT,
    "replacementSn" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "RMA_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "Store" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "RMA_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Supplier" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_RMA" ("createdAt", "faultDescription", "id", "invoiceNumber", "productName", "purchaseDate", "resolution", "serialNumber", "status", "storeId", "supplierId", "updatedAt") SELECT "createdAt", "faultDescription", "id", "invoiceNumber", "productName", "purchaseDate", "resolution", "serialNumber", "status", "storeId", "supplierId", "updatedAt" FROM "RMA";
DROP TABLE "RMA";
ALTER TABLE "new_RMA" RENAME TO "RMA";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
