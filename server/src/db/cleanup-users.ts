import { db } from "../config/database.js";

async function cleanup() {
  const emails = [
    "admin@pmc.local",
    "ppic@pmc.local",
    "transit@pmc.local",
    "gudang@pmc.local",
    "operator@pmc.local",
    "spv@pmc.local",
  ];

  const result = await db.user.deleteMany({
    where: { email: { in: emails } },
  });

  console.log(`Deleted ${result.count} user row(s) matching demo emails.`);
  process.exit(0);
}

cleanup().catch((err) => {
  console.error("Cleanup failed:", err);
  process.exit(1);
});
