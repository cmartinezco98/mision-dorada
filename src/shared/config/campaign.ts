/**
 * Configuración de la Campaña 1 "Misión Dorada".
 * Los datos marcados [CONFIRMAR] no deben inventarse: se dejan en `null`
 * hasta que el negocio entregue el valor oficial.
 */
export const campaignConfig = {
  /** Ruta pública del PDF de política de datos. [CONFIRMAR ruta final del sitio] */
  politicaDatosUrl: '/legal/politica-tratamiento-datos.pdf',
  /**
   * [CONFIRMAR] Si la promo completa ($19.999) debe verse antes del 23/12/2026.
   * `false` = Estado A (intriga) hasta la revelación; `true` = mostrar Estado B siempre.
   */
  showPromoBeforeReveal: false,
  /**
   * [CONFIRMAR] URLs oficiales. Mientras sean `null`, los botones se muestran
   * como "Próximamente" en lugar de enlazar a cuentas inventadas.
   */
  social: {
    instagram: null as string | null,
    tiktok: null as string | null,
    facebook: null as string | null,
  },
} as const;
