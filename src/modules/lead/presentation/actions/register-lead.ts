'use server';

import { cookies } from 'next/headers';
import { registerLead } from '../../application/register-lead';
import {
  CAMPAIGN_COOKIE_MAX_AGE_SECONDS,
  CAMPAIGN_COOKIE_NAME,
} from '../../domain/campaign';
import type { LeadFieldErrors, LeadInput } from '../../domain/lead';

export interface RegisterLeadState {
  readonly ok: boolean;
  readonly errors?: LeadFieldErrors;
  readonly message?: string;
}

/** Server Action: valida, guarda el lead en Supabase y activa la cookie tras éxito. */
export async function submitLead(input: LeadInput): Promise<RegisterLeadState> {
  if (typeof input?.honeypot === 'string' && input.honeypot.trim() !== '') {
    // Bot detectado: respondemos éxito sin guardar ni activar cookie.
    return { ok: true };
  }

  try {
    const outcome = await registerLead(input);
    if (!outcome.ok) {
      return { ok: false, errors: outcome.errors };
    }

    const cookieStore = await cookies();
    cookieStore.set(CAMPAIGN_COOKIE_NAME, '1', {
      httpOnly: false,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: CAMPAIGN_COOKIE_MAX_AGE_SECONDS,
    });

    return { ok: true };
  } catch {
    return {
      ok: false,
      message: 'No pudimos guardar tu registro. Revisa tu conexión e intenta de nuevo.',
    };
  }
}
