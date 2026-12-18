/**
 * Dominio de leads de campaña: tipos, validaciones y normalizaciones puras.
 */

export interface LeadInput {
  readonly nombre: string;
  readonly telefono: string;
  readonly correo: string;
  readonly autorizacion: boolean;
  /** Campo honeypot anti-bot: si llega con contenido no se guarda nada. */
  readonly honeypot?: string;
  readonly utmSource?: string | null;
  readonly utmMedium?: string | null;
  readonly utmCampaign?: string | null;
  readonly utmContent?: string | null;
  readonly utmTerm?: string | null;
  readonly qrPunto?: string | null;
}

export type LeadField = 'nombre' | 'telefono' | 'correo' | 'autorizacion';

export type LeadFieldErrors = Partial<Record<LeadField, string>>;

export interface ValidatedLead {
  readonly nombre: string;
  readonly telefono: string;
  readonly correo: string;
  readonly utmSource: string | null;
  readonly utmMedium: string | null;
  readonly utmCampaign: string | null;
  readonly utmContent: string | null;
  readonly utmTerm: string | null;
  readonly qrPunto: string | null;
}

export type LeadValidationResult =
  | { readonly ok: true; readonly value: ValidatedLead }
  | { readonly ok: false; readonly errors: LeadFieldErrors };

export const NOMBRE_MIN_LENGTH = 2;
export const NOMBRE_MAX_LENGTH = 80;
const UTM_MAX_LENGTH = 200;
const QR_PUNTO_MAX_LENGTH = 120;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function normalizeName(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ');
}

/**
 * Normaliza un celular colombiano a E.164 (`+57XXXXXXXXXX`).
 * Acepta 10 dígitos locales que empiecen por 3 o 12 dígitos con prefijo 57.
 */
export function normalizeColombianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  let local: string;

  if (digits.length === 10) {
    local = digits;
  } else if (digits.length === 12 && digits.startsWith('57')) {
    local = digits.slice(2);
  } else {
    return null;
  }

  if (!local.startsWith('3')) return null;
  return `+57${local}`;
}

function cleanToken(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed.slice(0, maxLength) : null;
}

/** Valida y normaliza los datos del formulario antes de persistir. */
export function validateLead(input: LeadInput): LeadValidationResult {
  const errors: LeadFieldErrors = {};

  const nombreRaw = typeof input.nombre === 'string' ? input.nombre : '';
  const nombre = normalizeName(nombreRaw);
  if (nombre.length < NOMBRE_MIN_LENGTH) {
    errors.nombre = 'Ingresa tu nombre (mínimo 2 caracteres).';
  } else if (nombre.length > NOMBRE_MAX_LENGTH) {
    errors.nombre = 'Tu nombre no puede superar los 80 caracteres.';
  }

  const telefonoRaw = typeof input.telefono === 'string' ? input.telefono : '';
  const telefono = normalizeColombianPhone(telefonoRaw);
  if (!telefono) {
    errors.telefono = 'Ingresa un celular colombiano de 10 dígitos (ej. 300 123 4567).';
  }

  const correoRaw = typeof input.correo === 'string' ? input.correo : '';
  const correo = correoRaw.trim().toLowerCase();
  if (!EMAIL_PATTERN.test(correo) || correo.length > 254) {
    errors.correo = 'Ingresa un correo electrónico válido (ej. nombre@correo.com).';
  }

  if (input.autorizacion !== true) {
    errors.autorizacion = 'Debes autorizar el tratamiento de tus datos para continuar.';
  }

  if (Object.keys(errors).length > 0 || !telefono) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      nombre,
      telefono,
      correo,
      utmSource: cleanToken(input.utmSource, UTM_MAX_LENGTH),
      utmMedium: cleanToken(input.utmMedium, UTM_MAX_LENGTH),
      utmCampaign: cleanToken(input.utmCampaign, UTM_MAX_LENGTH),
      utmContent: cleanToken(input.utmContent, UTM_MAX_LENGTH),
      utmTerm: cleanToken(input.utmTerm, UTM_MAX_LENGTH),
      qrPunto: cleanToken(input.qrPunto, QR_PUNTO_MAX_LENGTH),
    },
  };
}
