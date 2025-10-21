-- CreateTable
CREATE TABLE `Wheel` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `category` ENUM('PERFORMANCE', 'MOTORSPORT', 'UTILITY', 'CLASSIC') NOT NULL,
    `manufacturing` ENUM('FORJADA', 'FLOW_FORMING', 'FUNDICAO') NOT NULL,
    `basePrice` DECIMAL(10, 2) NOT NULL,
    `nominalWeightKg` DECIMAL(5, 2) NULL,
    `techDescription` VARCHAR(191) NULL,
    `description` VARCHAR(191) NULL,
    `threeDAssetId` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Wheel_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `WheelFinish` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `wheelId` INTEGER NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `hex` VARCHAR(191) NULL,
    `priceAdj` DECIMAL(10, 2) NULL,
    `isDefault` BOOLEAN NOT NULL DEFAULT false,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `WheelSize` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `wheelId` INTEGER NOT NULL,
    `diameterIn` INTEGER NOT NULL,
    `widthIn` DECIMAL(4, 1) NULL,
    `priceAdj` DECIMAL(10, 2) NULL,
    `weightKg` DECIMAL(5, 2) NULL,
    `isDefault` BOOLEAN NOT NULL DEFAULT false,

    UNIQUE INDEX `WheelSize_wheelId_diameterIn_widthIn_key`(`wheelId`, `diameterIn`, `widthIn`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `WheelImage` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `wheelId` INTEGER NOT NULL,
    `finishId` INTEGER NULL,
    `angle` ENUM('FRONT', 'DIAGONAL') NOT NULL,
    `url` VARCHAR(191) NOT NULL,
    `alt` VARCHAR(191) NULL,
    `sort` INTEGER NOT NULL DEFAULT 0,
    `isPrimary` BOOLEAN NOT NULL DEFAULT false,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ThreeDAsset` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `fileUrl` VARCHAR(191) NOT NULL,
    `preview` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Wheel` ADD CONSTRAINT `Wheel_threeDAssetId_fkey` FOREIGN KEY (`threeDAssetId`) REFERENCES `ThreeDAsset`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `WheelFinish` ADD CONSTRAINT `WheelFinish_wheelId_fkey` FOREIGN KEY (`wheelId`) REFERENCES `Wheel`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `WheelSize` ADD CONSTRAINT `WheelSize_wheelId_fkey` FOREIGN KEY (`wheelId`) REFERENCES `Wheel`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `WheelImage` ADD CONSTRAINT `WheelImage_wheelId_fkey` FOREIGN KEY (`wheelId`) REFERENCES `Wheel`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `WheelImage` ADD CONSTRAINT `WheelImage_finishId_fkey` FOREIGN KEY (`finishId`) REFERENCES `WheelFinish`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
