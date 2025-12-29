/*
  Warnings:

  - You are about to drop the `SmtpConfig` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "SmtpConfig" DROP CONSTRAINT "SmtpConfig_userId_fkey";

-- DropTable
DROP TABLE "SmtpConfig";

-- CreateTable
CREATE TABLE "smtpsConfigs" (
    "id" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "host" TEXT NOT NULL,
    "port" INTEGER NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "smtpsConfigs_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "smtpsConfigs" ADD CONSTRAINT "smtpsConfigs_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
