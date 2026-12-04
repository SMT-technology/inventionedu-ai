import { PrismaClient } from "@prisma/client";
import { AREA_KEYS } from "../lib/areas";

const prisma = new PrismaClient();

// 학년별 테스트 반 1개씩, 반마다 학생 8명. prisma/seed.sql과 같은 데이터다
// (Supabase SQL Editor에 그대로 붙여넣어 실행할 수 있도록 SQL 버전도 둔다).
const CLASSES = [
  {
    id: "class_g1",
    name: "1학년 1반",
    students: ["김민준", "이서연", "박도윤", "최지우", "정하은", "강시우", "조은우", "윤서아"],
  },
  {
    id: "class_g2",
    name: "2학년 1반",
    students: ["장하윤", "임지호", "한소율", "오준서", "서예은", "신도현", "권나은", "황건우"],
  },
  {
    id: "class_g3",
    name: "3학년 1반",
    students: ["안수아", "송민서", "전유준", "홍채원", "배현우", "노지안", "문서준", "양다인"],
  },
];

function genJoinCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 헷갈리는 0/O, 1/I 제외
  let code = "";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

async function main() {
  console.log("Seeding database...");

  await prisma.submission.deleteMany();
  await prisma.areaVisit.deleteMany();
  // User.classId와 Class.teacherId가 서로를 가리키므로 연결을 먼저 끊는다
  await prisma.user.updateMany({ data: { classId: null } });
  await prisma.class.deleteMany();
  await prisma.user.deleteMany();

  // 데모/개발용 교사 계정. 실제 교사 로그인(Google OAuth)은 이 이메일과 무관하며,
  // 운영 환경에서 진짜 교사를 초대하려면 /api/admin/teachers 를 따로 호출한다.
  const teacher = await prisma.user.create({
    data: { id: "teacher_1", email: "teacher1@inventedu.test", name: "김선생", role: "teacher" },
  });

  let n = 0;
  for (const c of CLASSES) {
    await prisma.class.create({
      data: { id: c.id, teacherId: teacher.id, name: c.name, joinCode: genJoinCode() },
    });

    for (const name of c.students) {
      n++;
      const student = await prisma.user.create({
        data: {
          id: `student_${n}`,
          email: `student${n}@inventedu.test`,
          name,
          role: "student",
          classId: c.id,
        },
      });

      // 학생마다 둘러본 영역 수를 다르게 해서 교사 대시보드의 "활동 현황"을 확인하기 쉽게 한다.
      const visitedCount = n % (AREA_KEYS.length + 1); // 0~4개 영역
      const visitedAreas = AREA_KEYS.slice(0, visitedCount);
      for (const area of visitedAreas) {
        await prisma.areaVisit.create({
          data: { userId: student.id, area, visitCount: 1 + (n % 3) },
        });
      }
      if (visitedAreas.length > 0) {
        await prisma.submission.create({
          data: {
            userId: student.id,
            area: visitedAreas[visitedAreas.length - 1],
            title: `${name}의 첫 기록`,
            content: "탐색하면서 알게 된 점을 적어봤어요.",
          },
        });
      }
    }
  }

  console.log("Seed complete:", { teacher: teacher.email, classes: CLASSES.length, students: n });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
