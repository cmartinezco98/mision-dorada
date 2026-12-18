import { POLITICA_VERSION } from '../domain/campaign';
import { validateLead, type LeadFieldErrors, type LeadInput } from '../domain/lead';
import { getLeadRepository } from '../infrastructure/lead.repository';
import type { LeadRepository } from './ports';

export type RegisterLeadOutcome =
  | { readonly ok: true; readonly duplicate: boolean }
  | { readonly ok: false; readonly errors: LeadFieldErrors };

/**
 * Caso de uso: valida el lead, arma el registro de trazabilidad (Ley 1581)
 * y lo guarda. El repositorio trata teléfonos repetidos como idempotentes.
 */
export async function registerLead(
  input: LeadInput,
  repository: LeadRepository = getLeadRepository(),
  now: Date = new Date(),
): Promise<RegisterLeadOutcome> {
  const validation = validateLead(input);
  if (!validation.ok) {
    return { ok: false, errors: validation.errors };
  }

  const result = await repository.save({
    ...validation.value,
    autorizacionDatos: true,
    politicaVersion: POLITICA_VERSION,
    autorizadoEn: now.toISOString(),
  });

  return { ok: true, duplicate: result.duplicate };
}
