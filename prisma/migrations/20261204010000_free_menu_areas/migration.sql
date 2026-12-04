-- v6: 자유 메뉴형(보드/HW/SW/로봇팔) 구조로 전환.
-- 기존 6단계 체계의 Submission/Progress는 새 구조와 의미가 달라 보존하지 않는다
-- (지금까지는 데모/테스트 데이터만 있었음 — 실제 학생 기록이 쌓인 뒤라면 이 스크립트를
--  그대로 쓰지 말고 백업/이관 절차를 먼저 상의할 것).

-- 1) Class: 학급 코드 추가. 기존 행에도 값이 있어야 하므로 nullable로 추가 → 채우기 → NOT NULL.
ALTER TABLE "Class" ADD COLUMN IF NOT EXISTS "joinCode" TEXT;

DO $$
DECLARE
  r RECORD;
  code TEXT;
BEGIN
  FOR r IN SELECT id FROM "Class" WHERE "joinCode" IS NULL LOOP
    LOOP
      code := upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6));
      EXIT WHEN NOT EXISTS (SELECT 1 FROM "Class" WHERE "joinCode" = code);
    END LOOP;
    UPDATE "Class" SET "joinCode" = code WHERE id = r.id;
  END LOOP;
END $$;

ALTER TABLE "Class" ALTER COLUMN "joinCode" SET NOT NULL;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes WHERE schemaname = 'public' AND indexname = 'Class_joinCode_key'
  ) THEN
    CREATE UNIQUE INDEX "Class_joinCode_key" ON "Class"("joinCode");
  END IF;
END $$;

-- 2) Submission: stage(Int, 1~6) -> area(String, board|hw|sw|arm).
-- 기존 6단계 체계의 기록은 새 영역과 1:1로 대응되지 않아 비우고 새로 시작한다.
DELETE FROM "Submission";
ALTER TABLE "Submission" DROP COLUMN IF EXISTS "stage";
ALTER TABLE "Submission" ADD COLUMN IF NOT EXISTS "area" TEXT;
ALTER TABLE "Submission" ALTER COLUMN "area" SET NOT NULL;

-- 3) Progress(6단계 상태값) -> AreaVisit(영역별 방문 집계). 완전히 새 테이블이라 기존 테이블은 버린다.
DROP TABLE IF EXISTS "Progress";

CREATE TABLE IF NOT EXISTS "AreaVisit" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "area" TEXT NOT NULL,
    "visitCount" INTEGER NOT NULL DEFAULT 1,
    "firstVisitedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastVisitedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "AreaVisit_pkey" PRIMARY KEY ("id")
);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes WHERE schemaname = 'public' AND indexname = 'AreaVisit_userId_area_key'
  ) THEN
    CREATE UNIQUE INDEX "AreaVisit_userId_area_key" ON "AreaVisit"("userId", "area");
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE constraint_name = 'AreaVisit_userId_fkey'
  ) THEN
    ALTER TABLE "AreaVisit" ADD CONSTRAINT "AreaVisit_userId_fkey"
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
  END IF;
END $$;
