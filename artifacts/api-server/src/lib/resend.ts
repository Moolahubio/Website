// Resend integration via Replit Connectors (blueprint id: resend)
// The SDK handles identity, token refresh, and auth headers automatically.
import { ReplitConnectors } from "@replit/connectors-sdk";

const WAITLIST_FROM = "MoolaHub <team@moolahub.io>";

export async function sendWaitlistThankYou(email: string): Promise<void> {
  const connectors = new ReplitConnectors();

  await connectors.proxy("resend", "/emails", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      from: WAITLIST_FROM,
      to: [email],
      subject: "You're on the MoolaHub waitlist",
      html: `
        <div style="font-family: -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif; max-width: 480px; margin: 0 auto; color: #0c1512;">
          <h1 style="font-size: 22px; margin: 0 0 16px;">Welcome to MoolaHub</h1>
          <p style="font-size: 15px; line-height: 1.6; color: #44524c;">
            Thanks for joining the waitlist! You're now on the list to be among the first
            to save smarter — on your own and with the communities you trust.
          </p>
          <p style="font-size: 15px; line-height: 1.6; color: #44524c;">
            We'll be in touch soon with early access and updates.
          </p>
          <p style="font-size: 15px; line-height: 1.6; color: #44524c; margin-top: 24px;">
            — The MoolaHub team
          </p>
        </div>
      `,
    }),
  });
}
