import { PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";
import { BODY_MAX } from "../schema";

const prisma = new PrismaClient();

// Sample todos are created for one real account, so they show up after you
// sign in. Find your id in the Clerk dashboard (Users), then run:
//   SEED_USER_ID=user_xxx npx prisma db seed
const userId = process.env.SEED_USER_ID;

async function main() {
  if (!userId) {
    throw new Error("Set SEED_USER_ID to your Clerk user id before seeding.");
  }
  await prisma.todo.createMany({
    data: Array.from({ length: 25 }).map(() => ({
      userId,
      title: faker.lorem.sentence({ min: 1, max: 3 }),
      body: faker.lorem.paragraph({ min: 1, max: 3 }).slice(0, BODY_MAX),
      completed: faker.datatype.boolean(),
      // Due dates are stored as UTC midnight, same as the app's date picker.
      dueDate: faker.datatype.boolean()
        ? new Date(faker.date.soon({ days: 14 }).toISOString().slice(0, 10))
        : null,
    })),
  });
}

main()
  .catch(async (e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
