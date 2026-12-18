'use client';

import type { ReactNode } from 'react';
import { campaignConfig } from '@/shared/config/campaign';
import { track } from '../lib/track';
import {
  FacebookIcon,
  GlobeIcon,
  InstagramIcon,
  WhatsAppIcon,
} from './campaign-icons';

interface SocialNetwork {
  readonly key: 'whatsapp' | 'website' | 'instagram' | 'facebook';
  readonly label: string;
  readonly url: string | null;
  readonly icon: ReactNode;
}

const NETWORKS: readonly SocialNetwork[] = [
  { key: 'whatsapp', label: 'WhatsApp', url: campaignConfig.social.whatsapp, icon: <WhatsAppIcon /> },
  { key: 'website', label: 'Página web', url: campaignConfig.social.website, icon: <GlobeIcon /> },
  { key: 'instagram', label: 'Instagram', url: campaignConfig.social.instagram, icon: <InstagramIcon /> },
  { key: 'facebook', label: 'Facebook', url: campaignConfig.social.facebook, icon: <FacebookIcon /> },
];

/** Bloque de redes sociales post-registro con el copy obligatorio exacto. */
export function SocialFollow() {
  return (
    <div className="flex flex-col gap-md rounded-card border border-brand-oro/60 bg-secondary-container p-lg">
      <p className="type-title-md text-center text-brand-cafe">
        Si quieres saber aún más sobre nosotros y obtener más beneficios, síguenos en nuestras
        redes sociales
      </p>

      <ul className="flex flex-wrap justify-center gap-sm">
        {NETWORKS.map((network) => (
          <li key={network.key}>
            {network.url ? (
              <a
                href={network.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Seguir en ${network.label}`}
                onClick={() => track('click_red_social', { red: network.key })}
                className="inline-flex min-h-11 items-center gap-sm rounded-full border border-brand-oro/60 bg-brand-crema-oscura px-md py-sm type-label-lg text-brand-cafe shadow-e1 transition-colors duration-150 hover:border-brand-oro hover:bg-secondary-fixed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-oro"
              >
                {network.icon}
                <span>{network.label}</span>
              </a>
            ) : (
              <span
                aria-disabled="true"
                title="Próximamente"
                className="inline-flex min-h-11 items-center gap-sm rounded-full border border-brand-oro/50 bg-brand-crema-oscura/70 px-md py-sm type-label-lg text-brand-cafe/70"
              >
                {network.icon}
                <span>{network.label}</span>
                <span className="type-label-sm text-brand-cafe/70">Próximamente</span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
