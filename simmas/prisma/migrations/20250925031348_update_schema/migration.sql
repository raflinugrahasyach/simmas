/*
  Warnings:

  - The `status` column on the `Magang` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- DropForeignKey
ALTER TABLE "public"."Dudi" DROP CONSTRAINT "Dudi_user_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Guru" DROP CONSTRAINT "Guru_user_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Logbook" DROP CONSTRAINT "Logbook_magang_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Magang" DROP CONSTRAINT "Magang_dudi_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Magang" DROP CONSTRAINT "Magang_guru_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Magang" DROP CONSTRAINT "Magang_siswa_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Siswa" DROP CONSTRAINT "Siswa_user_id_fkey";

-- AlterTable
ALTER TABLE "public"."Dudi" ALTER COLUMN "status" SET DEFAULT 'pending';

-- AlterTable
ALTER TABLE "public"."Logbook" ALTER COLUMN "status_verifikasi" SET DEFAULT 'pending';

-- AlterTable
ALTER TABLE "public"."Magang" DROP COLUMN "status",
ADD COLUMN     "status" "public"."Status" NOT NULL DEFAULT 'pending';

-- AddForeignKey
ALTER TABLE "public"."Siswa" ADD CONSTRAINT "Siswa_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Guru" ADD CONSTRAINT "Guru_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Dudi" ADD CONSTRAINT "Dudi_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Magang" ADD CONSTRAINT "Magang_siswa_id_fkey" FOREIGN KEY ("siswa_id") REFERENCES "public"."Siswa"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Magang" ADD CONSTRAINT "Magang_guru_id_fkey" FOREIGN KEY ("guru_id") REFERENCES "public"."Guru"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Magang" ADD CONSTRAINT "Magang_dudi_id_fkey" FOREIGN KEY ("dudi_id") REFERENCES "public"."Dudi"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Logbook" ADD CONSTRAINT "Logbook_magang_id_fkey" FOREIGN KEY ("magang_id") REFERENCES "public"."Magang"("id") ON DELETE CASCADE ON UPDATE CASCADE;
