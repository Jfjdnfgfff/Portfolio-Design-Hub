import { Router } from "express";
import { db, contactsTable } from "@workspace/db";
import { CreateContactBody } from "@workspace/api-zod";
import { desc, gte, count } from "drizzle-orm";

const router = Router();

router.post("/contacts", async (req, res) => {
  const parsed = CreateContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Validation failed" });
    return;
  }

  const { firstName, lastName, whatsapp, projectDetails } = parsed.data;

  const [contact] = await db
    .insert(contactsTable)
    .values({ firstName, lastName, whatsapp, projectDetails })
    .returning();

  res.status(201).json({
    ...contact,
    createdAt: contact.createdAt.toISOString(),
  });
});

router.get("/contacts", async (req, res) => {
  const contacts = await db
    .select()
    .from(contactsTable)
    .orderBy(desc(contactsTable.createdAt));

  res.json(
    contacts.map((c) => ({
      ...c,
      createdAt: c.createdAt.toISOString(),
    }))
  );
});

router.get("/contacts/stats", async (req, res) => {
  const now = new Date();

  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [totalResult] = await db.select({ value: count() }).from(contactsTable);
  const [weekResult] = await db
    .select({ value: count() })
    .from(contactsTable)
    .where(gte(contactsTable.createdAt, startOfWeek));
  const [monthResult] = await db
    .select({ value: count() })
    .from(contactsTable)
    .where(gte(contactsTable.createdAt, startOfMonth));

  res.json({
    total: totalResult?.value ?? 0,
    thisWeek: weekResult?.value ?? 0,
    thisMonth: monthResult?.value ?? 0,
  });
});

export default router;
