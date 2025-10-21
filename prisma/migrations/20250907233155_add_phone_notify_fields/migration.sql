-- DropIndex
DROP INDEX `User_createdAt_idx` ON `user`;

-- AlterTable
ALTER TABLE `user` ADD COLUMN `notify_opt_in` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `notify_opt_in_at` DATETIME(3) NULL,
    ADD COLUMN `phone` VARCHAR(32) NULL;
