/**
 * validate-phone.ts — validation serveur du numéro de téléphone
 * Service « Objets et bagages perdus » Dem Dikk
 *
 * Règles :
 *  - espaces, points, tirets et parenthèses ignorés ;
 *  - numéro étranger : commence par + ou 00 (hors 221), 8 à 15 chiffres ;
 *  - préfixe +221 ou 00221 optionnel pour le Sénégal ;
 *  - 9 chiffres nationaux : mobile 7[0-8]xxxxxxx, fixe 33/30/34xxxxxxx.
 */

function validatePhone(raw) {
  if (typeof raw !== "string") return { ok: false, e164: null, error: "invalid_phone" };

  // 1. Nettoyage : on retire espaces, points, tirets et parenthèses
  let s = raw.trim().replace(/[\s.\-()]/g, "");
  if (!s) return { ok: false, e164: null, error: "invalid_phone" };
  if (/^(\+|00)(?!221)[1-9]\d{7,14}$/.test(s)) return { ok: true, e164: s.replace(/^00/, "+"), error: null };

  // 2. Préfixe international optionnel
  if (s.startsWith("+221")) s = s.slice(4);
  else if (s.startsWith("00221")) s = s.slice(5);
  else if (s.startsWith("221") && s.length === 12) s = s.slice(3);

  // 3. Uniquement des chiffres, exactement 9
  if (!/^\d{9}$/.test(s)) return { ok: false, e164: null, error: "invalid_phone" };

  // 4. Plages sénégalaises valides
  if (!/^(7[0-8]|33|30|34)\d{7}$/.test(s)) {
    return { ok: false, e164: null, error: "invalid_phone" };
  }

  return { ok: true, e164: "+221" + s, error: null };
}

export { validatePhone };
