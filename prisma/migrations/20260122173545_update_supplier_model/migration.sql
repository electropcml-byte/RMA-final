/*
  Warnings:

  - You are about to drop the `Info` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `code` to the `Supplier` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Info_supplierId_key";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Info";
PRAGMA foreign_keys=on;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Supplier" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT,
    "phone" TEXT,
    "whatsapp" TEXT,
    "address" TEXT,
    "warrantyInfo" TEXT,
    "documentation" TEXT,
    "avgTime" INTEGER
);
INSERT INTO "new_Supplier" ("id", "name", "warrantyInfo") SELECT "id", "name", "warrantyInfo" FROM "Supplier";
DROP TABLE "Supplier";
ALTER TABLE "new_Supplier" RENAME TO "Supplier";
CREATE UNIQUE INDEX "Supplier_code_key" ON "Supplier"("code");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
