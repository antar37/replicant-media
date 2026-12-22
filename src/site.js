const html = (body, init = {}) =>
  new Response(body, {
    ...init,
    headers: {
      "content-type": "text/html; charset=utf-8",
      ...(init.headers || {}),
    },
  });

const escapeHtml = (value) =>
  String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const page = ({ title, message, detail = "", status = 200, headers }) =>
  html(
    `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)} — Replicant Media</title>
  <style>
    :root{color-scheme:dark;--bg:#030303;--ink:#f2f2e8;--muted:#8a928c;--acid:#7cff9b;--line:#f2f2e8}
    body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(circle at 50% 10%,rgba(124,255,155,.10),transparent 32rem),#000;color:var(--ink);font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;text-shadow:0 0 10px rgba(124,255,155,.12)}
    main{width:min(760px,calc(100vw - 32px));border:2px solid var(--line);background:var(--bg);padding:32px;box-shadow:0 0 32px rgba(124,255,155,.08)}
    h1{font-size:clamp(42px,12vw,104px);line-height:.86;margin:0 0 20px;text-transform:uppercase;letter-spacing:-.07em}
    p{line-height:1.65;color:var(--ink)}
    a{color:var(--acid);font-weight:700;text-transform:uppercase;letter-spacing:.12em;font-size:12px}
  </style>
</head>
<body><main><h1>${escapeHtml(title)}</h1><p>${escapeHtml(message)}</p>${detail ? `<p>${escapeHtml(detail)}</p>` : ""}<p><a href="/">← Back to Replicant Media</a></p></main></body>
</html>`,
    { status, headers: { "x-robots-tag": "noindex", "cache-control": "no-store", ...headers } }
  );

const field = (env, key, fallback) => env[`JOTFORM_FIELD_${key}`] || fallback;

function getFormValues(formData) {
  const services = formData.getAll("services").filter(Boolean).join(", ");
  // The form accepts "example.com"; store it as a full address.
  const rawUrl = String(formData.get("url") || "").trim();
  const url = rawUrl && !/^https?:\/\//i.test(rawUrl) ? `https://${rawUrl}` : rawUrl;
  return {
    name: formData.get("name") || "",
    email: String(formData.get("email") || "").trim(),
    company: formData.get("company") || "",
    url,
    services,
    budget: formData.get("budget") || "",
    timeline: formData.get("timeline") || "",
    projectBrief: formData.get("projectBrief") || "",
    bestNextStep: formData.get("bestNextStep") || "",
    websiteTrap: formData.get("websiteTrap") || "",
  };
}

function buildJotformPayload(env, values) {
  const formId = env.JOTFORM_FORM_ID;
  const payload = new URLSearchParams();

  payload.set("formID", formId);
  payload.set("simple_spc", formId);
  payload.set("submitSource", "replicant-media-site");
  payload.set("website", "");

  payload.set(field(env, "NAME", "q1_name"), values.name);
  payload.set(field(env, "EMAIL", "q2_email"), values.email);
  payload.set(field(env, "COMPANY", "q3_company"), values.company);
  payload.set(field(env, "WEBSITE", "q4_website"), values.url);
  payload.set(field(env, "SERVICES", "q5_services"), values.services);
  payload.set(field(env, "BUDGET", "q6_budget"), values.budget);
  payload.set(field(env, "TIMELINE", "q7_timeline"), values.timeline);
  payload.set(field(env, "PROJECT_BRIEF", "q8_projectBrief"), values.projectBrief);
  payload.set(field(env, "BEST_NEXT_STEP", "q9_bestNextStep"), values.bestNextStep);

  return payload;
}

async function handleContact(request, env) {
  if (request.method !== "POST") {
    return page({
      title: "Method blocked",
      message: "Use the contact form on the Replicant Media homepage.",
      status: 405,
      headers: { allow: "POST" },
    });
  }

  if (!env.JOTFORM_FORM_ID) {
    return page({
      title: "Form unavailable",
      message: "The form cannot send right now. Your brief was not sent.",
      detail: "Please email alex@replicant.media with the same details.",
      status: 503,
    });
  }

  const formData = await request.formData();
  const values = getFormValues(formData);

  if (values.websiteTrap) {
    return page({
      title: "Received",
      message: "Thanks. The brief was received.",
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || !String(values.projectBrief).trim()) {
    return page({
      title: "Two fields missing",
      message: "Add your email and what is stuck, then send the brief again.",
      status: 400,
    });
  }

  let jotformResponse;
  try {
    jotformResponse = await fetch(`https://submit.jotform.com/submit/${env.JOTFORM_FORM_ID}`, {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded;charset=UTF-8",
        "user-agent": "Replicant Media Worker Contact Form",
      },
      body: buildJotformPayload(env, values),
      redirect: "manual",
    });
  } catch (error) {
    console.error("contact: Jotform request failed", error);
  }

  if (!jotformResponse || ![200, 302, 303].includes(jotformResponse.status)) {
    if (jotformResponse) console.error("contact: Jotform status", jotformResponse.status);
    return page({
      title: "Not sent",
      message: "We could not confirm that your brief was sent.",
      detail: "Please email alex@replicant.media with the same details.",
      status: 502,
    });
  }

  return page({
    title: "Brief received",
    message: "Thanks. Replicant Media has your brief and will reply by email.",
  });
}

function handleHostedForm(env) {
  if (!env.JOTFORM_FORM_ID) {
    return Response.redirect(
      "mailto:alex@replicant.media?subject=Replicant%20Media%20project%20brief",
      302
    );
  }
  return Response.redirect(`https://form.jotform.com/${env.JOTFORM_FORM_ID}`, 302);
}

// Plain site handler (redirects, contact API, static assets). Wrapped with AgentLens in src/worker.js.
const site = {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === "www.replicant.media" || url.protocol === "http:") {
      url.hostname = "replicant.media";
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === "/api/contact") {
      return handleContact(request, env);
    }

    if (url.pathname === "/api/contact/form") {
      return handleHostedForm(env);
    }

    return env.ASSETS.fetch(request);
  },
};

export default site;
