/*
  Warnings:

  - You are about to drop the column `quantity` on the `cart` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `cart` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `cart` DROP FOREIGN KEY `Cart_productId_fkey`;

-- DropIndex
DROP INDEX `Cart_productId_fkey` ON `cart`;

-- AlterTable
ALTER TABLE `cart` DROP COLUMN `quantity`,
    DROP COLUMN `userId`,
    ADD COLUMN `size` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `product` ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `description` VARCHAR(191) NULL;
