const crypto = require('crypto');

const pageSize = 500;
const supabaseUrl = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const trackingKeyHex = process.env.TRACKING_KEY || '';
const dryRun = process.env.DRY_RUN !== '0';
const migrationTarget = process.env.MIGRATION_TARGET || '';
const confirmedProjectRef = process.env.CONFIRM_PROJECT_REF || '';
const productionProjectRef = process.env.PRODUCTION_PROJECT_REF || '';
const productionConfirmation = process.env.CONFIRM_PRODUCTION_BACKFILL || '';

if (!supabaseUrl || !serviceKey || !/^[0-9a-f]{64}$/i.test(trackingKeyHex)) {
  console.error('Set SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and a 32-byte hex TRACKING_KEY.');
  process.exit(1);
}
if (!dryRun && !['test', 'production'].includes(migrationTarget)) {
  console.error('Real writes require MIGRATION_TARGET=test or production.');
  process.exit(1);
}

let baseUrl;
try {
  const parsed = new URL(supabaseUrl);
  if (parsed.protocol !== 'https:') throw new Error('HTTPS required');
  baseUrl = parsed.origin;
  const projectRef = parsed.hostname.split('.')[0];
  if (!dryRun) {
    if (confirmedProjectRef !== projectRef) {
      throw new Error('CONFIRM_PROJECT_REF must exactly match the project reference in SUPABASE_URL.');
    }
    if (!/^[a-z0-9-]+$/i.test(productionProjectRef)) {
      throw new Error('Set PRODUCTION_PROJECT_REF to the known production project reference before writing.');
    }
    const isProduction = projectRef === productionProjectRef;
    if ((isProduction && migrationTarget !== 'production') || (!isProduction && migrationTarget !== 'test')) {
      throw new Error('MIGRATION_TARGET must match the configured production project reference.');
    }
    if (isProduction && productionConfirmation !== 'BACKFILL_PRODUCTION_TRACKING_KEYS') {
      throw new Error('Production writes also require CONFIRM_PRODUCTION_BACKFILL=BACKFILL_PRODUCTION_TRACKING_KEYS.');
    }
  }
} catch {
  console.error('Invalid project confirmation, target or SUPABASE_URL; no rows were changed.');
  process.exit(1);
}

const hmacKey = Buffer.from(trackingKeyHex, 'hex');

function fingerprintTrackingCode(value) {
  return crypto.createHmac('sha256', hmacKey)
    .update(`tracking:v1:${value.trim().toUpperCase()}`, 'utf8')
    .digest('hex');
}

function fingerprintAccessSecret(value) {
  return crypto.createHmac('sha256', hmacKey)
    .update(`access:v1:${value.trim().toUpperCase()}`, 'utf8')
    .digest('hex');
}

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${baseUrl}${path}`, {
      ...options,
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
      signal: AbortSignal.timeout(20000),
    });
  } catch {
    throw new Error('Supabase request failed. Check connectivity and retry.');
  }
  if (!response.ok) throw new Error(`Supabase returned HTTP ${response.status}.`);
  return response.status === 204 ? null : response.json();
}

async function main() {
  let offset = 0;
  let processed = 0;
  while (true) {
    const params = new URLSearchParams({
      select: 'id,tracking_code,tracking_key,access_secret_key',
      tracking_code: 'not.is.null',
      or: '(tracking_key.is.null,access_secret_key.is.null)',
      order: 'id.asc',
      limit: String(pageSize),
      offset: String(offset),
    });
    const rows = await request(`/rest/v1/declarations?${params}`);
    if (!Array.isArray(rows)) throw new Error('Supabase returned an invalid declarations page.');
    if (!rows.length) break;

    for (const row of rows) {
      if (typeof row.id !== 'string' || typeof row.tracking_code !== 'string' || !row.tracking_code.trim()) {
        throw new Error('A declaration has an invalid tracking code; no further rows were processed.');
      }
      if (row.tracking_key && row.access_secret_key) continue;
      if (!dryRun) {
        const filter = new URLSearchParams({
          id: `eq.${row.id}`,
          or: '(tracking_key.is.null,access_secret_key.is.null)',
          tracking_code: `eq.${row.tracking_code}`,
        });
        await request(`/rest/v1/declarations?${filter}`, {
          method: 'PATCH',
          headers: { Prefer: 'return=minimal' },
          body: JSON.stringify({
            tracking_key: fingerprintTrackingCode(row.tracking_code),
            access_secret_key: fingerprintAccessSecret(row.tracking_code),
          }),
        });
      }
      processed++;
    }

    if (rows.length < pageSize) break;
    if (dryRun) offset += rows.length;
  }

  if (dryRun) {
    console.log(`Lignes à traiter : ${processed} (DRY_RUN, aucune écriture).`);
  } else {
    console.log(`Terminé : ${processed} ligne(s) traitée(s) sur la cible ${migrationTarget}.`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
