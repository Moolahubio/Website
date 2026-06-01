// Sends the waitlist thank-you email via Resend.
// Prefers a directly-provided RESEND_API_KEY secret; if none is set, it falls
// back to the Replit Connectors integration (which handles auth automatically).
import { ReplitConnectors } from "@replit/connectors-sdk";

const WAITLIST_FROM = "MoolaHub <team@moolahub.io>";

function buildEmailPayload(email: string) {
  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light" />
    <title>You're on the MoolaHub waitlist</title>
  </head>
  <body style="margin:0; padding:0; background-color:#f4f7f5;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f7f5;">
      <tr>
        <td align="center" style="padding:40px 16px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px; background-color:#ffffff; border:1px solid #ddd4c8; border-radius:20px;">
            <tr>
              <td style="padding:40px 44px 0;" align="center">
                <span style="font-family:Georgia,'Times New Roman',serif; font-size:21px; font-weight:700; letter-spacing:-0.01em; color:#0c1512;">Moola<span style="color:#0e9e6e;">Hub</span></span>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 44px 0;" align="center">
                <p style="margin:0; font-family:Arial,Helvetica,sans-serif; font-size:12px; font-weight:700; letter-spacing:0.14em; text-transform:uppercase; color:#0e9e6e;">Success</p>
                <h1 style="margin:14px 0 0; font-family:Georgia,'Times New Roman',serif; font-size:34px; line-height:1.15; font-weight:700; letter-spacing:-0.02em; color:#0c1512;">
                  You're on the<br />
                  <span style="display:inline-block; margin-top:6px; padding:2px 12px; background-color:#f4e6c4; border-radius:8px; color:#0c1512;">waitlist</span>
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:26px 48px 0;" align="center">
                <p style="margin:0; font-family:Arial,Helvetica,sans-serif; font-size:15px; line-height:1.65; color:#4a5651;">
                  Thanks for your interest in MoolaHub. MoolaHub is a social savings platform that lets you save on your own and in trusted savings circles &mdash; building wealth together with the people you trust.
                </p>
                <p style="margin:18px 0 0; font-family:Arial,Helvetica,sans-serif; font-size:15px; line-height:1.65; color:#0c1512; font-weight:600;">
                  Early access is coming soon.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:30px 44px 0;" align="center">
                <table role="presentation" cellpadding="0" cellspacing="0" align="center">
                  <tr style="vertical-align:bottom;">
                    <td style="padding:0 4px; vertical-align:bottom;"><div style="width:26px; height:18px; background-color:#cdeede; border-radius:6px;"></div></td>
                    <td style="padding:0 4px; vertical-align:bottom;"><div style="width:26px; height:30px; background-color:#9fdcc1; border-radius:6px;"></div></td>
                    <td style="padding:0 4px; vertical-align:bottom;"><div style="width:26px; height:44px; background-color:#54c197; border-radius:6px;"></div></td>
                    <td style="padding:0 4px; vertical-align:bottom;"><div style="width:26px; height:60px; background-color:#0e9e6e; border-radius:6px;"></div></td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 44px 40px;" align="center">
                <div style="height:1px; background-color:#ddd4c8; line-height:1px; font-size:0;">&nbsp;</div>
                <p style="margin:24px 0 0; font-family:Arial,Helvetica,sans-serif; font-size:14px; line-height:1.6; color:#4a5651;">
                  &mdash; The MoolaHub team
                </p>
                <p style="margin:6px 0 0; font-family:Georgia,'Times New Roman',serif; font-size:14px; font-style:italic; color:#7a8680;">
                  Save now. Grow together.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    "Success — you're on the MoolaHub waitlist.",
    "",
    "Thanks for your interest in MoolaHub. MoolaHub is a social savings platform that lets you save on your own and in trusted savings circles — building wealth together with the people you trust.",
    "",
    "Early access is coming soon.",
    "",
    "— The MoolaHub team",
    "Save now. Grow together.",
  ].join("\n");

  return {
    from: WAITLIST_FROM,
    to: [email],
    subject: "You're on the MoolaHub waitlist",
    html,
    text,
  };
}

export async function sendWaitlistThankYou(email: string): Promise<void> {
  const payload = buildEmailPayload(email);
  const apiKey = process.env.RESEND_API_KEY;

  if (apiKey) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Resend API error (${response.status}): ${detail}`);
    }
    return;
  }

  const connectors = new ReplitConnectors();
  await connectors.proxy("resend", "/emails", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
}
