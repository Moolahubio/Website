import rateLimit, { ipKeyGenerator, type RateLimitRequestHandler } from "express-rate-limit";

export const waitlistRateLimiter: RateLimitRequestHandler = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  // Key on IP only. Including attacker-controlled headers such as User-Agent
  // in the key lets a client trivially bypass the limit by rotating that value.
  keyGenerator: (req) => ipKeyGenerator(req.ip ?? ""),
  handler: (req, res) => {
    req.log.warn(
      { ip: req.ip, ua: req.get("user-agent") },
      "Waitlist rate limit exceeded",
    );
    res
      .status(429)
      .json({ message: "Too many attempts. Please try again in a little while." });
  },
});
