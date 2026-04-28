import { corsHeaders } from "@supabase/supabase-js/cors";

interface Body {
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  yearsExperience?: string | null;
  coverLetter?: string | null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = (await req.json()) as Body;

    if (!body.fullName || !body.email || !body.jobTitle) {
      return new Response(JSON.stringify({ error: "missing fields" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    const NOTIFICATION_EMAIL = Deno.env.get("NOTIFICATION_EMAIL");

    if (!RESEND_API_KEY || !NOTIFICATION_EMAIL) {
      console.log("Email notification skipped — missing RESEND_API_KEY or NOTIFICATION_EMAIL secret.");
      console.log("Application:", body);
      return new Response(JSON.stringify({ ok: true, sent: false, reason: "secrets_not_configured" }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const html = `
      <h2>New job application</h2>
      <p><strong>Position:</strong> ${escapeHtml(body.jobTitle)}</p>
      <p><strong>Name:</strong> ${escapeHtml(body.fullName)}</p>
      <p><strong>Email:</strong> <a href="mailto:${escapeHtml(body.email)}">${escapeHtml(body.email)}</a></p>
      <p><strong>Phone:</strong> ${escapeHtml(body.phone)}</p>
      ${body.yearsExperience ? `<p><strong>Years of experience:</strong> ${escapeHtml(body.yearsExperience)}</p>` : ""}
      ${body.coverLetter ? `<p><strong>Cover letter:</strong></p><pre style="white-space:pre-wrap;font-family:inherit">${escapeHtml(body.coverLetter)}</pre>` : ""}
      <hr/>
      <p style="color:#666;font-size:12px">View the full application (with CV download) in the MZYYAR admin dashboard.</p>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "MZYYAR Careers <onboarding@resend.dev>",
        to: [NOTIFICATION_EMAIL],
        reply_to: body.email,
        subject: `New application: ${body.jobTitle} — ${body.fullName}`,
        html,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("Resend error:", text);
      return new Response(JSON.stringify({ ok: false, error: text }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ ok: true, sent: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}