import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const RECIPIENTS = [
  "info@nomi-media.com",
  "alon@startech-media.com",
  "nadav@luminarix-media.com",
  "sumeet@luminarix-media.com",
];


const escapeHtml = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const renderValue = (value: unknown): string => {
  if (value === null || value === undefined || value === "") {
    return `<span style="color:#9ca3af;">—</span>`;
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return `<span style="color:#9ca3af;">—</span>`;
    return value.map((v) => escapeHtml(v)).join(", ");
  }
  return escapeHtml(value);
};

const row = (label: string, value: unknown) => `
  <tr>
    <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;background:#f9fafb;font-weight:600;color:#374151;font-size:14px;width:38%;vertical-align:top;">
      ${escapeHtml(label)}
    </td>
    <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#111827;font-size:14px;vertical-align:top;">
      ${renderValue(value)}
    </td>
  </tr>
`;

const linkList = (urls: unknown) => {
  if (!Array.isArray(urls) || urls.length === 0) {
    return `<span style="color:#9ca3af;">—</span>`;
  }
  return urls
    .map(
      (u) =>
        `<a href="${escapeHtml(u)}" style="color:#4f46e5;word-break:break-all;">${escapeHtml(u)}</a>`,
    )
    .join("<br/>");
};

const buildHtml = (payload: Record<string, any>) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>New Campaign Brief Submission</title>
</head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.08);">

          <tr>
            <td style="background:linear-gradient(135deg,#4f46e5,#7c3aed);padding:32px 40px;text-align:center;">
              <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;letter-spacing:-0.3px;">
                New Campaign Brief Submitted
              </h1>
              <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:13px;">
                Luminarix Media
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:32px 40px;">

              <h2 style="margin:0 0 14px;color:#1f2937;font-size:16px;border-bottom:2px solid #e5e7eb;padding-bottom:8px;">
                Campaign Details
              </h2>
              <table cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;margin-bottom:24px;">
                ${row("Company Name", payload.company_name)}
                ${row("Email Address", payload.email_address)}
                ${row("Campaign Name", payload.campaign_name)}
              </table>

              <h2 style="margin:0 0 14px;color:#1f2937;font-size:16px;border-bottom:2px solid #e5e7eb;padding-bottom:8px;">
                Targeting &amp; Traffic
              </h2>
              <table cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;margin-bottom:24px;">
                ${row("Media Types", payload.media_types)}
                ${row("Channels", payload.channels)}
                ${row("GEO", payload.geo)}
                ${row("Devices", payload.devices)}
                ${row("Additional Targeting", payload.additional_targeting)}
                ${row("Allowlist", payload.allowlist)}
                ${row("Blocklist", payload.blocklist)}
              </table>

              <h2 style="margin:0 0 14px;color:#1f2937;font-size:16px;border-bottom:2px solid #e5e7eb;padding-bottom:8px;">
                Conversion
              </h2>
              <table cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;margin-bottom:24px;">
                ${row("Conversion Name", payload.conversion_name)}
                ${row("Conversion Types", payload.conversion_types)}
                ${row("Integration Types", payload.integration_types)}
                ${row("Max Conversions / Day", payload.max_conversions_per_day)}
                ${row("Goals Count", payload.goals_count)}
              </table>

              <h2 style="margin:0 0 14px;color:#1f2937;font-size:16px;border-bottom:2px solid #e5e7eb;padding-bottom:8px;">
                Creative &amp; URLs
              </h2>
              <table cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;margin-bottom:8px;">
                <tr>
                  <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;background:#f9fafb;font-weight:600;color:#374151;font-size:14px;width:38%;vertical-align:top;">
                    Target URLs
                  </td>
                  <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#111827;font-size:14px;vertical-align:top;">
                    ${linkList(payload.target_urls)}
                  </td>
                </tr>
                ${row("Creative Size", payload.creative_size)}
                <tr>
                  <td style="padding:10px 14px;background:#f9fafb;font-weight:600;color:#374151;font-size:14px;width:38%;vertical-align:top;">
                    Creative Files
                  </td>
                  <td style="padding:10px 14px;color:#111827;font-size:14px;vertical-align:top;">
                    ${linkList(payload.creative_urls)}
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <tr>
            <td style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:18px 40px;text-align:center;">
              <p style="margin:0;color:#9ca3af;font-size:12px;line-height:1.6;">
                Automated notification from the Luminarix Campaign Brief form.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const payload = await req.json();

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) throw new Error("RESEND_API_KEY is not configured");

    const subject = `New Campaign Brief Submitted${payload.campaign_name ? ` — ${payload.campaign_name}` : payload.conversion_name ? ` — ${payload.conversion_name}` : ""}`;
    const html = buildHtml(payload || {});

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Luminarix Campaign Brief <info@campaigns.tryautoquote.com>",
        to: RECIPIENTS,
        subject,
        html,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Resend API error (${res.status})`);
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("adv-campaignbrief-formsubmission error:", error);
    return new Response(JSON.stringify({ error: (error as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
