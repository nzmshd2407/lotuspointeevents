import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";

const TO = "infor.lotuspointe@gmail.com";
const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_mail/gmail/v1";

const str = (max: number) => z.string().trim().max(max).optional().default("");
const Body = z.object({
  formType: z.enum(["tour", "quote", "chat"]),
  website: z.string().optional(), // honeypot
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: str(20),
  eventType: str(100),
  eventDate: str(20),
  startTime: str(20),
  endTime: str(20),
  tourDate: str(20),
  tourTime: str(20),
  guestCount: str(10),
  setupStyle: str(50),
  dayType: str(50),
  hoursNeeded: str(20),
  notes: str(5000),
});

const FORM_LABEL = { tour: "Tour Request", quote: "Quote Request", chat: "Live Agent Request (Chat)" };

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const b64 = (s: string) =>
  btoa(Array.from(new TextEncoder().encode(s), (b) => String.fromCharCode(b)).join(""));
const header = (v: string) => (/^[\x00-\x7F]*$/.test(v) ? v : `=?UTF-8?B?${b64(v)}?=`);

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const parsed = Body.safeParse(await req.json());
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
    const d = parsed.data;
    if (d.website) return json({ ok: true }); // bot

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    const GMAIL_KEY = Deno.env.get("GOOGLE_MAIL_API_KEY");
    if (!LOVABLE_API_KEY || !GMAIL_KEY) throw new Error("Email service not configured");

    const submitted = new Date().toLocaleString("en-US", { timeZone: "America/Chicago", dateStyle: "full", timeStyle: "short" });
    const rows: [string, string][] = [
      ["Form", FORM_LABEL[d.formType]],
      ["Submitted", `${submitted} (Central Time)`],
      ["Name", d.name],
      ["Email", d.email],
      ["Phone", d.phone],
      ["Event Type", d.eventType],
      ["Event Date", d.eventDate],
      ["Start Time", d.startTime],
      ["End Time", d.endTime],
      ["Preferred Tour Date", d.tourDate],
      ["Preferred Tour Time", d.tourTime],
      ["Guest Count", d.guestCount],
      ["Setup Style", d.setupStyle],
      ["Event Schedule", d.dayType],
      ["Hours Needed", d.hoursNeeded],
    ].filter(([, v]) => v) as [string, string][];

    const subject = `NEW LOTUS POINTE INQUIRY — ${d.name} — ${d.eventType || FORM_LABEL[d.formType]}`;
    const html = `<div style="font-family:Georgia,serif;max-width:640px;margin:auto;color:#1f4d3a">
<h2 style="color:#b08d57;border-bottom:2px solid #b08d57;padding-bottom:8px">New ${esc(FORM_LABEL[d.formType])}</h2>
<table style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
${rows.map(([k, v]) => `<tr><td style="padding:8px;background:#fbf3f1;font-weight:bold;width:40%;border-bottom:1px solid #eee">${esc(k)}</td><td style="padding:8px;border-bottom:1px solid #eee">${esc(v)}</td></tr>`).join("")}
</table>
${d.notes ? `<h3 style="color:#b08d57">Message / Notes</h3><p style="font-family:Arial,sans-serif;white-space:pre-wrap;background:#fbf3f1;padding:12px;border-radius:8px">${esc(d.notes)}</p>` : ""}
<p style="font-family:Arial,sans-serif;font-size:13px;color:#666">Reply to this email to respond directly to ${esc(d.name)}.</p></div>`;

    const raw = b64([
      `To: ${TO}`,
      `Reply-To: ${d.email}`,
      `Subject: ${header(subject)}`,
      "MIME-Version: 1.0",
      'Content-Type: text/html; charset="UTF-8"',
      "Content-Transfer-Encoding: base64",
      "",
      b64(html),
    ].join("\r\n")).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

    // Backup copy (kept even if email fails, for retry)
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    await admin.from("inquiries").insert({
      inquiry_type: d.formType === "tour" ? "tour" : "quote",
      lead_source: d.formType === "chat" ? "chat" : "website",
      name: d.name, email: d.email, phone: d.phone || "-",
      event_type: d.eventType || null, event_date: d.eventDate || null,
      start_time: d.startTime || null, end_time: d.endTime || null,
      tour_date: d.tourDate || null, tour_time: d.tourTime || null,
      guest_count: d.guestCount || null, setup_style: d.setupStyle || null,
      notes: [d.dayType && `Schedule: ${d.dayType}`, d.hoursNeeded && `Hours: ${d.hoursNeeded}`, d.notes].filter(Boolean).join(" | "),
    }).then(({ error }) => error && console.error("backup insert failed", error));

    let res: Response | null = null;
    for (let i = 0; i < 3; i++) {
      res = await fetch(`${GATEWAY_URL}/users/me/messages/send`, {
        method: "POST",
        headers: { Authorization: `Bearer ${LOVABLE_API_KEY}`, "X-Connection-Api-Key": GMAIL_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ raw }),
      });
      if (res.ok || res.status < 500) break;
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
    if (!res!.ok) {
      const details = await res!.text();
      console.error(`Gmail send failed [${res!.status}]: ${details}`);
      return json({ error: "Email delivery failed", status: res!.status, details }, 502);
    }
    return json({ ok: true });
  } catch (e) {
    console.error(e);
    return json({ error: String(e instanceof Error ? e.message : e) }, 500);
  }
});
