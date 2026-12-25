/**
 * Configuración de la Campaña 1 "Misión Dorada".
 * Los datos marcados [CONFIRMAR] no deben inventarse: se dejan en `null`
 * hasta que el negocio entregue el valor oficial.
 */
export const campaignConfig = {
  /** Ruta pública del PDF de política de datos. [CONFIRMAR ruta final del sitio] */
  politicaDatosUrl: '/legal/politica-tratamiento-datos.pdf',
  /**
   * [CONFIRMAR] Si la promo completa (siguiente pedido con domicilio gratis) debe verse antes del 23/12/2026.
   * `false` = Estado A (intriga) hasta la revelación; `true` = mostrar Estado B siempre.
   */
  showPromoBeforeReveal: false,
  /**
   * [CONFIRMAR] URLs oficiales. Mientras sean `null`, los botones se muestran
   * como "Próximamente" en lugar de enlazar a cuentas inventadas.
   */
  social: {
    /** WhatsApp oficial confirmado en negocio.md (+57 323 266 4946). */
    whatsapp:
      'https://wa.me/573232664946?text=' +
      encodeURIComponent(
        'Hola, acabo de registrarme en la lista dorada y quiero conocer todos mis beneficios.',
      ),
    /** Página web oficial. [CONFIRMAR dominio final] Temporalmente la raíz de esta landing. */
    website: '/' as string | null,
    instagram: 'https://www.instagram.com/pizzadoradacolombia' as string | null,
    facebook:
      'https://www.facebook.com/people/Pizza-dorada-Colombia/61596437458144/' as string | null,
  },
} as const;
