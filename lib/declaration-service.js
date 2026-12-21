const crypto = require('crypto');
const net = require('net');

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function getConfig() {
  const {
    SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY,
    TRACKING_KEY,
    SITE_ORIGIN,
    CRON_SECRET,
    DECLARATION_PRIVACY_NOTICES
  } = process.env;
  const SUPABASE_URL = process.env.SUPABASE_URL || process.env.URL_SUPABASE;
  const SUPABASE_ADMIN_EMAIL = process.env.SUPABASE_ADMIN_EMAIL || process.env.ADMIN_USER;
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SERVICE_ROLE_KEY ||
      !SUPABASE_ADMIN_EMAIL || !SITE_ORIGIN || !CRON_SECRET ||
      !DECLARATION_PRIVACY_NOTICES || !/^[0-9a-f]{64}$/i.test(TRACKING_KEY || '')) {
    throw new HttpError(503, 'Le suivi en ligne n’est pas encore configuré.');
  }
  let baseUrl;
  let allowedOrigin;
  let privacyNotices;
  try {
    const supabaseUrl = new URL(SUPABASE_URL);
    const siteUrl = new URL(SITE_ORIGIN);
    if (supabaseUrl.protocol !== 'https:' || siteUrl.protocol !== 'https:') {
      throw new Error('HTTPS required');
    }
    baseUrl = supabaseUrl.origin;
    allowedOrigin = siteUrl.origin;
    privacyNotices = JSON.parse(DECLARATION_PRIVACY_NOTICES);
  } catch {
    throw new HttpError(503, 'La configuration du suivi en ligne est invalide.');
  }
  if (!privacyNotices || typeof privacyNotices !== 'object' ||
      ['fr', 'en', 'wo'].some(language =>
        typeof privacyNotices[language] !== 'string' ||
        privacyNotices[language].trim().length < 80 ||
        privacyNotices[language].length > 2000)) {
    throw new HttpError(503, 'Les informations de confidentialité du suivi sont incomplètes.');
  }
  return {
    baseUrl,
    anonKey: SUPABASE_ANON_KEY,
    serviceKey: SUPABASE_SERVICE_ROLE_KEY,
    trackingKey: Buffer.from(TRACKING_KEY, 'hex'),
    adminEmail: SUPABASE_ADMIN_EMAIL,
    allowedOrigin,
    cronSecret: CRON_SECRET,
    privacyNotices
  };
}

function getCleanupConfig() {
  const SUPABASE_URL = process.env.SUPABASE_URL || process.env.URL_SUPABASE;
  const { SUPABASE_SERVICE_ROLE_KEY, CRON_SECRET } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || !CRON_SECRET) {
    throw new HttpError(503, 'La configuration du nettoyage des déclarations est incomplète.');
  }
  let baseUrl;
  try {
    const supabaseUrl = new URL(SUPABASE_URL);
    if (supabaseUrl.protocol !== 'https:') throw new Error('HTTPS required');
    baseUrl = supabaseUrl.origin;
  } catch {
    throw new HttpError(503, 'La configuration du nettoyage des déclarations est invalide.');
  }
  return {
    baseUrl,
    serviceKey: SUPABASE_SERVICE_ROLE_KEY,
    cronSecret: CRON_SECRET
  };
}

async function supabase(config, path, options = {}) {
  let response;
  try {
    response = await fetch(`${config.baseUrl}${path}`, {
      ...options,
      headers: {
        apikey: config.serviceKey,
        Authorization: `Bearer ${config.serviceKey}`,
        ...(options.body && !(options.body instanceof Buffer) ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers
      },
      signal: AbortSignal.timeout(12000)
    });
  } catch {
    throw new HttpError(502, 'Le service de suivi est momentanément inaccessible. Réessayez.');
  }
  if (!response.ok) {
    const error = new Error(`Supabase request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  if (response.status === 204) return null;
  return response.json();
}

async function rateLimit(config, req, action, limit, windowSeconds) {
  const forwardedFor = req.headers['x-forwarded-for'];
  const clientIp = typeof forwardedFor === 'string'
    ? forwardedFor.split(',')[0].trim()
    : '';
  if (!net.isIP(clientIp)) {
    throw new HttpError(503, 'La protection contre les envois abusifs est indisponible.');
  }

  const keyHash = crypto.createHash('sha256').update(clientIp).digest('hex');
  let allowed;
  try {
    allowed = await supabase(config, '/rest/v1/rpc/consume_declaration_rate_limit', {
      method: 'POST',
      body: JSON.stringify({
        p_client_key: keyHash,
        p_action: action,
        p_limit: limit,
        p_window_seconds: windowSeconds
      })
    });
  } catch {
    throw new HttpError(503, 'La protection contre les envois abusifs est indisponible. Réessayez.');
  }
  if (allowed !== true) {
    throw new HttpError(429, 'Trop de tentatives. Veuillez réessayer plus tard.');
  }
}

module.exports = {
  HttpError,
  getCleanupConfig,
  getConfig,
  rateLimit,
  supabase
};
