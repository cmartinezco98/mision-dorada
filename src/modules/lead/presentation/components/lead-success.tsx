'use client';

import type { CampaignView } from '../../domain/campaign';
import { SparkIcon, VerifiedIcon } from './campaign-icons';
import { SocialFollow } from './social-follow';

interface LeadSuccessProps {
  readonly view: CampaignView;
}

/** Pantalla de bienvenida tras registrarse (o al volver con cookie activa). */
export function LeadSuccess({ view }: LeadSuccessProps) {
  return (
    <div className="flex animate-fade-in flex-col gap-lg">
      <div className="flex flex-col items-center gap-sm text-center">
        <span className="grid size-16 place-items-center rounded-full bg-brand-cafe text-secondary-fixed shadow-gold-inset">
          <VerifiedIcon className="size-9" />
        </span>
        <p className="inline-flex items-center gap-xs type-label-md uppercase text-brand-cafe">
          <SparkIcon className="size-4 shrink-0" />
          Lista Dorada · Registro confirmado
          <SparkIcon className="size-4 shrink-0" />
        </p>
        <h2 className="type-headline-md text-brand-cafe">¡Bienvenido a PIZZA DORADA!</h2>
        <p className="type-title-md text-on-secondary-fixed-variant">
          Ya haces parte de nuestra lista dorada.
        </p>
        <p className="type-body-lg text-on-secondary-fixed-variant">
          En breve nos contactaremos contigo para que conozcas todos tus beneficios.
        </p>
      </div>

      {view === 'promo' ? (
        <div className="flex flex-col gap-xs rounded-card border border-brand-oro/60 bg-secondary-container p-md">
          <p className="type-label-lg text-brand-cafe">Condiciones de tu promoción</p>
          <p className="type-body-md text-brand-cafe/80">
            Aplica solo a la primera compra, solo para pizzas tamaño Dorino ($19.999), domicilio
            gratis incluido en esa primera compra, en Mosquera, Funza y Madrid. Vigente hasta
            finales de diciembre de 2026.
          </p>
        </div>
      ) : null}

      <div className="flex flex-col gap-sm">
        <p className="text-center type-body-md text-on-secondary-fixed-variant">
          Puedes seguirnos en nuestras redes sociales para conocer más sobre nosotros y tus
          beneficios.
        </p>
        <SocialFollow />
      </div>
    </div>
  );
}
