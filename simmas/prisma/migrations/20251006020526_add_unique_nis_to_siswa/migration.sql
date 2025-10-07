/*
  Warnings:

  - A unique constraint covering the columns `[nis]` on the table `siswa` will be added. If there are existing duplicate values, this will fail.
  - Made the column `nis` on table `siswa` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "public"."siswa" DROP CONSTRAINT "siswa_user_id_fkey";

-- AlterTable
ALTER TABLE "public"."siswa" ALTER COLUMN "nis" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "siswa_nis_key" ON "public"."siswa"("nis");

-- AddForeignKey
ALTER TABLE "public"."siswa" ADD CONSTRAINT "siswa_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
