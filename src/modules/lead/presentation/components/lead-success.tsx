'use client';

import type { CampaignView } from '../../domain/campaign';
import { SealIcon } from './campaign-icons';
import { SocialFollow } from './social-follow';

interface LeadSuccessProps {
  readonly view: CampaignView;
}

/** Estado "ya registrado" / éxito: confirmación, secreto y bloque de redes. */
export function LeadSuccess({ view }: LeadSuccessProps) {
  return (
    <div className="flex animate-fade-in flex-col gap-lg">
      <div className="flex flex-col items-center gap-sm text-center">
        <span className="grid size-14 place-items-center rounded-full bg-secondary-container text-on-secondary-container shadow-gold-inset">
          <SealIcon className="size-8" />
        </span>
        <h2 className="type-headline-md text-on-surface">Ya estás en la lista dorada ✅</h2>
        <p className="type-body-lg text-on-surface-variant">
          Tu beneficio en la primera compra está asegurado. Te escribiremos por WhatsApp cuando se
          revele el secreto.
        </p>
      </div>

      {view === 'intriga' ? (
        <p className="rounded-card border border-brand-oro/40 bg-brand-crema-oscura px-md py-sm text-center type-label-lg text-brand-cafe">
          El secreto se revela el 23 de diciembre a las 7:00 p.m.
        </p>
      ) : (
        <div className="flex flex-col gap-xs rounded-card border border-brand-oro/40 bg-brand-crema-oscura p-md">
          <p className="type-label-lg text-brand-cafe">Condiciones de tu promoción</p>
          <p className="type-body-md text-on-surface-variant">
            Aplica solo a la primera compra, solo para pizzas tamaño Dorino ($19.999), domicilio
            gratis incluido en esa primera compra, en Mosquera, Funza y Madrid. Vigente hasta
            finales de diciembre de 2026.
          </p>
        </div>
      )}

      <SocialFollow />
    </div>
  );
}
