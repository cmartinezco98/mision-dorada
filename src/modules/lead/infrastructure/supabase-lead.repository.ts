import type { LeadRecord, LeadRepository, SaveLeadResult } from '../application/ports';

export interface SupabaseLeadConfig {
  readonly url: string;
  readonly serviceRoleKey: string;
}

/**
 * Persiste leads en `leads_campana_1` vía PostgREST usando la service role key
 * (solo servidor). El upsert ignora duplicados por `telefono` para que el
 * registro sea idempotente y no exponga si el número ya existía.
 */
export class SupabaseLeadRepository implements LeadRepository {
  constructor(private readonly config: SupabaseLeadConfig) {}

  async save(record: LeadRecord): Promise<SaveLeadResult> {
    const response = await fetch(
      `${this.config.url}/rest/v1/leads_campana_1?on_conflict=telefono`,
      {
        method: 'POST',
        headers: {
          apikey: this.config.serviceRoleKey,
          Authorization: `Bearer ${this.config.serviceRoleKey}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=ignore-duplicates,return=representation',
        },
        body: JSON.stringify({
          nombre: record.nombre,
          telefono: record.telefono,
          correo: record.correo,
          autorizacion_datos: record.autorizacionDatos,
          politica_version: record.politicaVersion,
          autorizado_en: record.autorizadoEn,
          utm_source: record.utmSource,
          utm_medium: record.utmMedium,
          utm_campaign: record.utmCampaign,
          utm_content: record.utmContent,
          utm_term: record.utmTerm,
          qr_punto: record.qrPunto,
        }),
        cache: 'no-store',
      },
    );

    if (response.status === 409) {
      return { duplicate: true };
    }

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      throw new Error(`Supabase insert lead falló (${response.status}): ${detail.slice(0, 300)}`);
    }

    const body = await response.json().catch(() => null);
    const duplicate = Array.isArray(body) && body.length === 0;
    return { duplicate };
  }
}
