-- 로봇교육 웹앱 테스트 데이터 (prisma/seed.ts와 같은 구성)
-- Supabase 대시보드 > SQL Editor에 전체를 붙여넣고 Run. 기존 데이터는 모두 지워진다.
-- 주의: 이 스크립트를 실행하려면 먼저 prisma/migrations/20261204010000_free_menu_areas/migration.sql을
-- (아직 적용 안 했다면) 먼저 실행해 Class.joinCode / AreaVisit / Submission.area 컬럼이 있어야 한다.
BEGIN;

DELETE FROM "Submission";
DELETE FROM "AreaVisit";
-- User.classId와 Class.teacherId가 서로를 가리키므로 연결을 먼저 끊는다
UPDATE "User" SET "classId" = NULL;
DELETE FROM "Class";
DELETE FROM "User";

-- 데모/개발용 교사 계정. 실제 교사 로그인(Google OAuth)은 이 이메일과 무관하며,
-- 운영 환경에서 진짜 교사를 초대하려면 /api/admin/teachers 를 따로 호출한다.
INSERT INTO "User" (id, email, name, role) VALUES ('teacher_1', 'teacher1@inventedu.test', '김선생', 'teacher');

-- 1학년 1반 (학급코드: G1CODE)
INSERT INTO "Class" (id, "teacherId", name, "joinCode") VALUES ('class_g1', 'teacher_1', '1학년 1반', 'G1CODE');
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_1', 'student1@inventedu.test', '김민준', 'student', 'class_g1');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_1_board', 'student_1', 'board', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_2', 'student2@inventedu.test', '이서연', 'student', 'class_g1');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_2_board', 'student_2', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_2_hw', 'student_2', 'hw', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_3', 'student3@inventedu.test', '박도윤', 'student', 'class_g1');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_3_board', 'student_3', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_3_hw', 'student_3', 'hw', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_3_sw', 'student_3', 'sw', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_4', 'student4@inventedu.test', '최지우', 'student', 'class_g1');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_4_board', 'student_4', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_4_hw', 'student_4', 'hw', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_4_sw', 'student_4', 'sw', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_4_arm', 'student_4', 'arm', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_5', 'student5@inventedu.test', '정하은', 'student', 'class_g1');
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_6', 'student6@inventedu.test', '강시우', 'student', 'class_g1');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_6_board', 'student_6', 'board', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_7', 'student7@inventedu.test', '조은우', 'student', 'class_g1');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_7_board', 'student_7', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_7_hw', 'student_7', 'hw', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_8', 'student8@inventedu.test', '윤서아', 'student', 'class_g1');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_8_board', 'student_8', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_8_hw', 'student_8', 'hw', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_8_sw', 'student_8', 'sw', NOW());

-- 2학년 1반 (학급코드: G2CODE)
INSERT INTO "Class" (id, "teacherId", name, "joinCode") VALUES ('class_g2', 'teacher_1', '2학년 1반', 'G2CODE');
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_9', 'student9@inventedu.test', '장하윤', 'student', 'class_g2');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_9_board', 'student_9', 'board', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_10', 'student10@inventedu.test', '임지호', 'student', 'class_g2');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_10_board', 'student_10', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_10_hw', 'student_10', 'hw', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_11', 'student11@inventedu.test', '한소율', 'student', 'class_g2');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_11_board', 'student_11', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_11_hw', 'student_11', 'hw', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_11_sw', 'student_11', 'sw', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_12', 'student12@inventedu.test', '오준서', 'student', 'class_g2');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_12_board', 'student_12', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_12_hw', 'student_12', 'hw', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_12_sw', 'student_12', 'sw', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_12_arm', 'student_12', 'arm', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_13', 'student13@inventedu.test', '서예은', 'student', 'class_g2');
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_14', 'student14@inventedu.test', '신도현', 'student', 'class_g2');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_14_board', 'student_14', 'board', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_15', 'student15@inventedu.test', '권나은', 'student', 'class_g2');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_15_board', 'student_15', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_15_hw', 'student_15', 'hw', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_16', 'student16@inventedu.test', '황건우', 'student', 'class_g2');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_16_board', 'student_16', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_16_hw', 'student_16', 'hw', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_16_sw', 'student_16', 'sw', NOW());

-- 3학년 1반 (학급코드: G3CODE)
INSERT INTO "Class" (id, "teacherId", name, "joinCode") VALUES ('class_g3', 'teacher_1', '3학년 1반', 'G3CODE');
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_17', 'student17@inventedu.test', '안수아', 'student', 'class_g3');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_17_board', 'student_17', 'board', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_18', 'student18@inventedu.test', '송민서', 'student', 'class_g3');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_18_board', 'student_18', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_18_hw', 'student_18', 'hw', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_19', 'student19@inventedu.test', '전유준', 'student', 'class_g3');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_19_board', 'student_19', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_19_hw', 'student_19', 'hw', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_19_sw', 'student_19', 'sw', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_20', 'student20@inventedu.test', '홍채원', 'student', 'class_g3');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_20_board', 'student_20', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_20_hw', 'student_20', 'hw', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_20_sw', 'student_20', 'sw', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_20_arm', 'student_20', 'arm', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_21', 'student21@inventedu.test', '배현우', 'student', 'class_g3');
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_22', 'student22@inventedu.test', '노지안', 'student', 'class_g3');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_22_board', 'student_22', 'board', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_23', 'student23@inventedu.test', '문서준', 'student', 'class_g3');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_23_board', 'student_23', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_23_hw', 'student_23', 'hw', NOW());
INSERT INTO "User" (id, email, name, role, "classId") VALUES ('student_24', 'student24@inventedu.test', '양다인', 'student', 'class_g3');
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_24_board', 'student_24', 'board', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_24_hw', 'student_24', 'hw', NOW());
INSERT INTO "AreaVisit" (id, "userId", area, "lastVisitedAt") VALUES ('visit_24_sw', 'student_24', 'sw', NOW());

-- 제출 기록 몇 건 (대시보드 "최근 활동" 확인용)
INSERT INTO "Submission" (id, "userId", area, title, content) VALUES ('sub_4', 'student_4', 'arm', '최지우의 첫 기록', '탐색하면서 알게 된 점을 적어봤어요.');
INSERT INTO "Submission" (id, "userId", area, title, content) VALUES ('sub_8', 'student_8', 'sw', '윤서아의 첫 기록', '탐색하면서 알게 된 점을 적어봤어요.');
INSERT INTO "Submission" (id, "userId", area, title, content) VALUES ('sub_12', 'student_12', 'arm', '오준서의 첫 기록', '탐색하면서 알게 된 점을 적어봤어요.');
INSERT INTO "Submission" (id, "userId", area, title, content) VALUES ('sub_20', 'student_20', 'arm', '홍채원의 첫 기록', '탐색하면서 알게 된 점을 적어봤어요.');

COMMIT;
