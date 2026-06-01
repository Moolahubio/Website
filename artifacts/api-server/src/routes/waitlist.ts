import { Router, type IRouter } from "express";
import { JoinWaitlistBody } from "@workspace/api-zod";
import { db, waitlistSignupsTable } from "@workspace/db";
import { sendWaitlistThankYou } from "../lib/resend";
import { waitlistRateLimiter } from "../middlewares/rateLimit";

const router: IRouter = Router();

router.post("/waitlist", waitlistRateLimiter, async (req, res) => {
  const parsed = JoinWaitlistBody.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ message: "Please enter a valid email address." });
    return;
  }

  // Honeypot: real users never see or fill the `company` field. A non-empty
  // value means an automated bot, so we drop the request before touching the
  // database or sending an email, while returning a normal-looking success.
  if (parsed.data.company && parsed.data.company.trim() !== "") {
    req.log.warn({ ip: req.ip }, "Waitlist honeypot triggered");
    res.json({ status: "joined" });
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

  // Always return the same response regardless of whether the email was already
  // present. Returning a distinct "already_joined" status would let anyone
  // enumerate which addresses are on the waitlist — a confidentiality issue.
  res.json({ status: "joined" });
});

export default router;
