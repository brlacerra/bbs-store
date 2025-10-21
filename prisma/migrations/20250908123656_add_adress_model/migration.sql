-- CreateTable
CREATE TABLE `Address` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `label` VARCHAR(40) NULL,
    `recipient` VARCHAR(120) NULL,
    `phone` VARCHAR(32) NULL,
    `street` VARCHAR(160) NOT NULL,
    `number` VARCHAR(20) NULL,
    `complement` VARCHAR(80) NULL,
    `district` VARCHAR(80) NULL,
    `city` VARCHAR(80) NOT NULL,
    `state` VARCHAR(40) NOT NULL,
    `postalCode` VARCHAR(20) NOT NULL,
    `country` VARCHAR(2) NOT NULL DEFAULT 'BR',
    `isDefault` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Address_userId_isDefault_idx`(`userId`, `isDefault`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Address` ADD CONSTRAINT `Address_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
