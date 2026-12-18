/**
 * Reglas de tiempo y constantes de la Campaña 1 "Misión Dorada".
 * Lógica pura: sin React, Next ni acceso a red.
 */

/** Revelación: 23/12/2026, 7:00 p.m. hora de Colombia (UTC-5). */
export const REVEAL_AT_ISO = '2026-12-23T19:00:00-05:00';
export const REVEAL_AT_MS = new Date(REVEAL_AT_ISO).getTime();

export type CampaignView = 'intriga' | 'promo';

/** Cookie que marca que el usuario ya está en la lista dorada. */
export const CAMPAIGN_COOKIE_NAME = 'md_registrado';
/** 30 días: cubre el cierre de campaña + margen. [CONFIRMAR duración] */
export const CAMPAIGN_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

/** Versión de la política de tratamiento de datos aceptada por el lead. */
export const POLITICA_VERSION = '2026-12';

/** Devuelve qué estado de la landing debe mostrarse. */
export function resolveCampaignView(
  nowMs: number = Date.now(),
  showPromoBeforeReveal: boolean = false,
): CampaignView {
  return nowMs >= REVEAL_AT_MS || showPromoBeforeReveal ? 'promo' : 'intriga';
}
