-- CreateEnum
CREATE TYPE "public"."Status" AS ENUM ('PENDING', 'FAILED', 'SUCCESS');

-- CreateTable
CREATE TABLE "public"."Notification" (
    "id" SERIAL NOT NULL,
    "from" TEXT NOT NULL,
    "to" TEXT NOT NULL,
    "status" "public"."Status" NOT NULL,

    CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);
