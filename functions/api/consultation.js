import {
  MIN_FORM_FILL_MS,
  SERVICE_LABELS,
  URGENCY_LABELS,
  escapeHtml,
  validateConsultationPayload,
} from '../../src/utils/consultationValidation.js';

const MAX_PAYLOAD_BYTES = 16384;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_SEC = 900; // 15 minutes
const RATE_LIMIT_MAP_MAX_KEYS = 1000;
const REF_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// In-isolate fallback rate limiter used when RATE_LIMIT_KV is not bound
const memoryRateStore = new Map();

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
  });
}

// Generates a collision-resistant short tracking reference using Web Crypto
function generateReferenceId() {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let code = '';
  for (let i = 0; i < bytes.length; i += 1) {
    code += REF_ALPHABET[bytes[i] % REF_ALPHABET.length];
  }
  return `VRT-${code}`;
}

function isOriginAllowed(request, env) {
  const origin = request.headers.get('Origin');
  if (!origin) return true;

  const allowed = new Set([new URL(request.url).origin]);
  if (typeof env.ALLOWED_ORIGIN === 'string' && env.ALLOWED_ORIGIN.trim()) {
    for (const entry of env.ALLOWED_ORIGIN.split(',')) {
      const trimmed = entry.trim();
      if (trimmed) allowed.add(trimmed);
    }
  }

  return allowed.has(origin);
}

// Enforces a 5-requests-per-15-min window per client IP (KV when bound, in-isolate Map fallback)
async function checkRateLimit(ip, env) {
  const nowSec = Math.floor(Date.now() / 1000);
  const windowBucket = Math.floor(nowSec / RATE_LIMIT_WINDOW_SEC);
  const windowResetSec = (windowBucket + 1) * RATE_LIMIT_WINDOW_SEC;
  const retryAfterSeconds = Math.max(1, windowResetSec - nowSec);
  const key = `rl:consultation:${ip}:${windowBucket}`;

  if (env.RATE_LIMIT_KV && typeof env.RATE_LIMIT_KV.get === 'function') {
    const rawCount = await env.RATE_LIMIT_KV.get(key);
    const count = rawCount ? Number.parseInt(rawCount, 10) : 0;
    if (count >= RATE_LIMIT_MAX) {
      return { limited: true, retryAfterSeconds };
    }
    await env.RATE_LIMIT_KV.put(key, String(count + 1), {
      expirationTtl: RATE_LIMIT_WINDOW_SEC,
    });
    return { limited: false, retryAfterSeconds };
  }

  // Prune expired entries occasionally to keep isolate memory bounded
  if (memoryRateStore.size > RATE_LIMIT_MAP_MAX_KEYS) {
    for (const [entryKey, entry] of memoryRateStore.entries()) {
      if (entry.expiresAt <= nowSec) {
        memoryRateStore.delete(entryKey);
      }
    }
  }

  const current = memoryRateStore.get(key);
  if (current && current.expiresAt > nowSec) {
    if (current.count >= RATE_LIMIT_MAX) {
      return { limited: true, retryAfterSeconds };
    }
    current.count += 1;
    memoryRateStore.set(key, current);
    return { limited: false, retryAfterSeconds };
  }

  memoryRateStore.set(key, {
    count: 1,
    expiresAt: windowResetSec,
  });
  return { limited: false, retryAfterSeconds };
}

async function verifyTurnstileToken(token, remoteIp, secretKey) {
  const formBody = new URLSearchParams({
    secret: secretKey,
    response: token,
    remoteip: remoteIp,
  });

  const response = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formBody.toString(),
    }
  );

  if (!response.ok) {
    return false;
  }

  const result = await response.json();
  return Boolean(result && result.success);
}

function buildEmailContent({ referenceId, sanitized }) {
  const serviceLabel = SERVICE_LABELS[sanitized.service] || sanitized.service;
  const urgencyLabel = URGENCY_LABELS[sanitized.urgency] || sanitized.urgency;
  const submittedAt = new Date().toISOString();

  const textLines = [
    `New Vertium Consultation Request`,
    `Reference ID: ${referenceId}`,
    `Submitted At: ${submittedAt}`,
    ``,
    `Division: ${serviceLabel}`,
    `Priority: ${urgencyLabel}`,
    `Full Name: ${sanitized.fullName}`,
    `Email: ${sanitized.email}`,
    `Phone / WhatsApp: ${sanitized.phone || 'Not provided'}`,
    `Organization: ${sanitized.organization || 'Not provided'}`,
    ``,
    `Brief Overview:`,
    sanitized.message,
  ];

  const htmlMessage = escapeHtml(sanitized.message).replace(/\n/g, '<br />');

  const html = `
    <div style="font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; color: #111827; max-width: 640px; margin: 0 auto;">
      <div style="background: #002917; color: #ffffff; padding: 20px 24px; border-radius: 10px 10px 0 0;">
        <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #34d399;">Vertium Coordination Desk</p>
        <h1 style="margin: 0; font-size: 20px;">New Consultation Request</h1>
      </div>
      <div style="border: 1px solid #e5e7eb; border-top: none; padding: 24px; border-radius: 0 0 10px 10px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
          <tr><td style="padding: 8px 0; color: #6b7280; width: 150px;"><strong>Reference ID</strong></td><td style="padding: 8px 0; font-family: monospace; font-weight: 700; color: #0c8d4e;">${escapeHtml(referenceId)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;"><strong>Division</strong></td><td style="padding: 8px 0;">${escapeHtml(serviceLabel)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;"><strong>Priority</strong></td><td style="padding: 8px 0;">${escapeHtml(urgencyLabel)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;"><strong>Full Name</strong></td><td style="padding: 8px 0;">${escapeHtml(sanitized.fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;"><strong>Email</strong></td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(sanitized.email)}" style="color: #0c8d4e;">${escapeHtml(sanitized.email)}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;"><strong>Phone / WhatsApp</strong></td><td style="padding: 8px 0;">${escapeHtml(sanitized.phone || 'Not provided')}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;"><strong>Organization</strong></td><td style="padding: 8px 0;">${escapeHtml(sanitized.organization || 'Not provided')}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;"><strong>Submitted (UTC)</strong></td><td style="padding: 8px 0;">${escapeHtml(submittedAt)}</td></tr>
        </table>
        <div style="border-top: 1px solid #e5e7eb; padding-top: 16px;">
          <p style="margin: 0 0 8px; font-size: 13px; font-weight: 700; color: #002917; text-transform: uppercase; letter-spacing: 0.06em;">Brief Overview</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #1f2937;">${htmlMessage}</p>
        </div>
      </div>
    </div>
  `.trim();

  return {
    subject: `[${referenceId}] ${serviceLabel} Inquiry — ${sanitized.fullName}`,
    text: textLines.join('\n'),
    html,
  };
}

// Cloudflare Pages Function handling POST /api/consultation with layered security guards
export async function onRequestPost({ request, env }) {
  const safeEnv = env || {};

  // 1. Origin check (prevents cross-site forged submissions)
  if (!isOriginAllowed(request, safeEnv)) {
    return jsonResponse(
      { ok: false, error: 'Request origin is not permitted.' },
      403
    );
  }

  // 2. Enforce JSON content type
  const contentType = request.headers.get('Content-Type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse(
      { ok: false, error: 'Content-Type must be application/json.' },
      415
    );
  }

  // 3. Payload size guard (header pre-check + body byte check)
  const declaredLength = Number.parseInt(
    request.headers.get('Content-Length') || '0',
    10
  );
  if (declaredLength > MAX_PAYLOAD_BYTES) {
    return jsonResponse(
      { ok: false, error: 'Request payload is too large.' },
      413
    );
  }

  const rawText = await request.text();
  if (new TextEncoder().encode(rawText).byteLength > MAX_PAYLOAD_BYTES) {
    return jsonResponse(
      { ok: false, error: 'Request payload is too large.' },
      413
    );
  }

  // 4. Strict JSON parse
  let body;
  try {
    body = JSON.parse(rawText);
  } catch {
    return jsonResponse(
      { ok: false, error: 'Malformed JSON request body.' },
      400
    );
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return jsonResponse(
      { ok: false, error: 'Invalid request payload.' },
      400
    );
  }

  // 5. Per-IP rate limit
  const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
  const rateCheck = await checkRateLimit(clientIp, safeEnv);
  if (rateCheck.limited) {
    return jsonResponse(
      {
        ok: false,
        error:
          'Too many consultation requests were sent from your connection. Please wait a few minutes or call our desk directly.',
      },
      429,
      { 'Retry-After': String(rateCheck.retryAfterSeconds) }
    );
  }

  // 6. Honeypot trap (silently accept bots without dispatching mail)
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return jsonResponse({ ok: true, referenceId: generateReferenceId() }, 200);
  }

  // 7. Minimum form-fill duration guard (also rejects future-dated timestamps)
  const startedAt = Number(body.formStartedAt);
  const elapsedMs = Date.now() - startedAt;
  if (!Number.isFinite(startedAt) || elapsedMs < MIN_FORM_FILL_MS) {
    return jsonResponse(
      {
        ok: false,
        error:
          'Submission arrived too quickly. Please review your details and try again.',
      },
      400
    );
  }

  // 8. Cloudflare Turnstile bot verification (fail closed unless dev bypass is explicitly set)
  const devBypassTurnstile = safeEnv.ALLOW_DEV_WITHOUT_TURNSTILE === 'true';
  if (!devBypassTurnstile) {
    if (!safeEnv.TURNSTILE_SECRET_KEY) {
      return jsonResponse(
        {
          ok: false,
          error:
            'Security verification is not configured on the server yet. Please contact us directly by phone or email.',
        },
        503
      );
    }

    const turnstileToken =
      typeof body.turnstileToken === 'string' ? body.turnstileToken.trim() : '';
    if (!turnstileToken) {
      return jsonResponse(
        {
          ok: false,
          error: 'Please complete the security verification before submitting.',
          fieldErrors: {
            turnstile:
              'Please complete the security verification before submitting.',
          },
        },
        400
      );
    }

    let verified = false;
    try {
      verified = await verifyTurnstileToken(
        turnstileToken,
        clientIp,
        safeEnv.TURNSTILE_SECRET_KEY
      );
    } catch {
      return jsonResponse(
        {
          ok: false,
          error:
            'Unable to verify security check right now. Please try again or reach us directly.',
        },
        502
      );
    }

    if (!verified) {
      return jsonResponse(
        {
          ok: false,
          error:
            'Security verification failed or expired. Please complete the check and try again.',
          fieldErrors: {
            turnstile:
              'Security verification failed or expired. Please try again.',
          },
        },
        403
      );
    }
  }

  // 9. Server-side validation, allowlists, and sanitization
  const { isValid, errors, sanitized } = validateConsultationPayload(body);
  if (!isValid) {
    return jsonResponse(
      {
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors: errors,
      },
      400
    );
  }

  // 10. Deliver email via Resend REST API (fail closed if API key is missing)
  if (!safeEnv.RESEND_API_KEY) {
    return jsonResponse(
      {
        ok: false,
        error:
          'Online submission is temporarily unavailable. Please reach our desk directly by phone or email.',
      },
      503
    );
  }

  const referenceId = generateReferenceId();
  const toEmail = safeEnv.CONSULTATION_TO_EMAIL || 'info@vertiumltd.com';
  const fromEmail =
    safeEnv.CONSULTATION_FROM_EMAIL || 'Vertium Desk <noreply@vertiumltd.com>';
  const emailContent = buildEmailContent({ referenceId, sanitized });

  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${safeEnv.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: sanitized.email,
        subject: emailContent.subject,
        text: emailContent.text,
        html: emailContent.html,
      }),
    });

    if (!emailResponse.ok) {
      console.error('Resend API error status:', emailResponse.status);
      return jsonResponse(
        {
          ok: false,
          error:
            'We could not deliver your request right now. Please try again shortly or contact our desk directly.',
        },
        502
      );
    }
  } catch (err) {
    console.error('Resend network error:', err?.message || 'unknown');
    return jsonResponse(
      {
        ok: false,
        error:
          'We could not deliver your request right now. Please try again shortly or contact our desk directly.',
      },
      502
    );
  }

  return jsonResponse({ ok: true, referenceId }, 200);
}
