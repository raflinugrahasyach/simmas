/*
  Warnings:

  - A unique constraint covering the columns `[npsn]` on the table `school_settings` will be added. If there are existing duplicate values, this will fail.
  - Made the column `npsn` on table `school_settings` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "public"."school_settings" ALTER COLUMN "logo_url" SET DATA TYPE TEXT,
ALTER COLUMN "npsn" SET NOT NULL,
ALTER COLUMN "npsn" SET DATA TYPE TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "school_settings_npsn_key" ON "public"."school_settings"("npsn");
