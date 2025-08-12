-- AlterTable
ALTER TABLE "public"."Task" ADD COLUMN     "deadline" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "Task_deadline_idx" ON "public"."Task"("deadline");
