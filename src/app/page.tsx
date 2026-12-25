import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import {
  CAMPAIGN_COOKIE_NAME,
  resolveCampaignView,
} from '@/modules/lead/domain/campaign';
import { IntrigueLanding } from '@/modules/lead/presentation/components/intrigue-landing';
import { PromoLanding } from '@/modules/lead/presentation/components/promo-landing';
import { campaignConfig } from '@/shared/config/campaign';

export const dynamic = 'force-dynamic';

/** Metadata coherente con el estado vigente: intriga no revela la marca. */
export async function generateMetadata(): Promise<Metadata> {
  const view = resolveCampaignView(Date.now(), campaignConfig.showPromoBeforeReveal);

  if (view === 'promo') {
    const title = 'Pizza Dorada | Tu siguiente pedido con domicilio gratis';
    const description =
      'Tu siguiente pedido en Pizza Dorada va con domicilio GRATIS después de inscribirte en el club. Regístrate en la lista dorada. Mosquera, Funza y Madrid.';
    return {
      title,
      description,
      openGraph: {
        title,
        description,
        locale: 'es_CO',
        type: 'website',
        siteName: 'Pizza Dorada',
      },
    };
  }

  const title = '¿Ya viste los raros del barrio? | Lista Dorada';
  const description =
    'El secreto se revela muy pronto. Regístrate gratis y desbloquea un beneficio especial en tu siguiente pedido.';
  return {
    title,
    description,
    openGraph: {
      title: '¿Ya viste los raros que aparecieron en el barrio?',
      description: 'El secreto se revela muy pronto. Los que entren primero, ganan.',
      locale: 'es_CO',
      type: 'website',
    },
  };
}

export default async function HomePage() {
  const cookieStore = await cookies();
  const initiallyRegistered = cookieStore.get(CAMPAIGN_COOKIE_NAME)?.value === '1';
  const view = resolveCampaignView(Date.now(), campaignConfig.showPromoBeforeReveal);

  return view === 'promo' ? (
    <PromoLanding initiallyRegistered={initiallyRegistered} />
  ) : (
    <IntrigueLanding initiallyRegistered={initiallyRegistered} />
  );
}
