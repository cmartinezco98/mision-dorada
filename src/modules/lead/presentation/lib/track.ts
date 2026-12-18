export type TrackEventName =
  | 'page_view'
  | 'form_start'
  | 'form_submit'
  | 'lead_registrado'
  | 'click_red_social';

type TrackingWindow = Window & {
  dataLayer?: Record<string, unknown>[];
};

/**
 * Emisor ligero de eventos de campaña. Empuja a `window.dataLayer` (GA4/GTM)
 * si existe y dispara un CustomEvent `md:track` para píxeles externos.
 * [CONFIRMAR] si se instala GA4 o píxel de Meta.
 */
export function track(event: TrackEventName, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;

  const detail = { event, ...params };
  window.dispatchEvent(new CustomEvent('md:track', { detail }));

  const dataLayer = (window as TrackingWindow).dataLayer;
  if (Array.isArray(dataLayer)) {
    dataLayer.push(detail);
  }
}
