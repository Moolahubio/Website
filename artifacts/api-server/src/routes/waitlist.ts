import { Router, type IRouter } from "express";
import { JoinWaitlistBody } from "@workspace/api-zod";
import { db, waitlistSignupsTable } from "@workspace/db";
import { sendWaitlistThankYou } from "../lib/resend";

const router: IRouter = Router();

router.post("/waitlist", async (req, res) => {
  const parsed = JoinWaitlistBody.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ message: "Please enter a valid email address." });
    return;
  }

  const email = parsed.data.email.trim().toLowerCase();

  const inserted = await db
    .insert(waitlistSignupsTable)
    .values({ email })
    .onConflictDoNothing({ target: waitlistSignupsTable.email })
    .returning({ id: waitlistSignupsTable.id });

  const isNewSignup = inserted.length > 0;

  if (isNewSignup) {
    try {
      await sendWaitlistThankYou(email);
    } catch (err) {
      req.log.error({ err }, "Failed to send waitlist thank-you email");
    }
  }

  res.json({ status: isNewSignup ? "joined" : "already_joined" });
});

export default router;
