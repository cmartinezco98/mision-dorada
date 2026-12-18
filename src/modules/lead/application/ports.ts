export interface LeadRecord {
  readonly nombre: string;
  readonly telefono: string;
  readonly correo: string;
  readonly autorizacionDatos: true;
  readonly politicaVersion: string;
  readonly autorizadoEn: string;
  readonly utmSource: string | null;
  readonly utmMedium: string | null;
  readonly utmCampaign: string | null;
  readonly utmContent: string | null;
  readonly utmTerm: string | null;
  readonly qrPunto: string | null;
}

export interface SaveLeadResult {
  readonly duplicate: boolean;
}

export interface LeadRepository {
  save(record: LeadRecord): Promise<SaveLeadResult>;
}
