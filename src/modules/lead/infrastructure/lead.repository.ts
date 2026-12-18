import { requireEnv } from '@/shared/config/env';
import type { LeadRepository } from '../application/ports';
import { SupabaseLeadRepository } from './supabase-lead.repository';

let instance: LeadRepository | null = null;

/** Devuelve la instancia perezosa del repositorio de leads. */
export function getLeadRepository(): LeadRepository {
  if (!instance) {
    instance = new SupabaseLeadRepository({
      url: requireEnv('SUPABASE_URL').replace(/\/$/, ''),
      serviceRoleKey: requireEnv('SUPABASE_SERVICE_ROLE_KEY'),
    });
  }
  return instance;
}
