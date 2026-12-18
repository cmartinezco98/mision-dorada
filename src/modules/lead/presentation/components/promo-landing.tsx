import Image from 'next/image';
import { BackgroundVideoSequence } from './background-video-sequence';
import { PinIcon, SparkIcon } from './campaign-icons';
import { IntroReveal } from './intro-reveal';
import { LeadCapture } from './lead-capture';

interface PromoLandingProps {
  readonly initiallyRegistered: boolean;
}

/** Estado B — desde la revelación (23 dic, 7:00 p.m. en adelante). */
export function PromoLanding({ initiallyRegistered }: PromoLandingProps) {
  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-inverse-surface text-inverse-on-surface">
      {/* Videos de fondo en secuencia: horno y luego pizza, en loop silencioso. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <BackgroundVideoSequence
          sources={['/videos/horno-background.mp4', '/videos/pizza-background.mp4']}
        />
      </div>
      {/* Capa de blur oscuro: aparece junto con el contenido tras la intro. */}
      <div aria-hidden="true" className="intro-veil pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-inverse-surface/60 backdrop-blur-sm" />
        <div className="absolute inset-0 bg-gradient-to-b from-inverse-surface/70 via-inverse-surface/35 to-inverse-surface/85" />
      </div>

      <IntroReveal className="relative mx-auto flex w-full max-w-page flex-1 flex-col px-margin py-lg md:px-margin-desktop md:py-xl">
        <header className="flex flex-wrap items-center justify-between gap-sm">
          <span className="inline-flex items-center gap-sm">
            <Image
              src="/logo-header-trim.png"
              alt="Pizza Dorada"
              width={171}
              height={148}
              priority
              className="h-12 w-auto"
            />
            <span className="type-headline-sm text-inverse-on-surface">Pizza Dorada</span>
          </span>
          <span className="inline-flex min-h-10 items-center gap-sm rounded-full bg-secondary-container px-md py-sm type-label-md uppercase text-on-secondary-container shadow-gold-inset">
            <SparkIcon className="size-4" />
            Promo de lanzamiento
          </span>
        </header>

        <section className="mx-auto flex w-full max-w-content flex-1 flex-col items-center justify-center gap-lg py-xl text-center">
          <p className="inline-flex items-center gap-sm type-label-md uppercase text-secondary-fixed-dim">
            <PinIcon className="size-4 shrink-0" />
            Ya llegó · Mosquera · Funza · Madrid
          </p>

          <h1 className="type-display-lg-mobile text-inverse-on-surface md:type-display-lg">
            LLEGÓ PIZZA DORADA. Y TU PRIMERA PIZZA TIENE{' '}
            <span className="text-brand-oro">DOMICILIO GRATIS</span>.
          </h1>

          <p className="type-title-lg text-inverse-on-surface">
            Tu primera Pizza Dorada por{' '}
            <span className="text-brand-oro">$19.999</span> con domicilio GRATIS. Solo por
            registrarte en la lista dorada.
          </p>

          <div className="flex w-full flex-col gap-xs rounded-card border border-brand-oro/40 bg-inverse-surface/70 p-lg text-left shadow-gold-inset backdrop-blur-sm">
            <p className="type-label-lg uppercase text-secondary-fixed-dim">
              Condiciones de la promoción
            </p>
            <p className="type-body-md text-inverse-on-surface/85">
              Aplica solo a la primera compra, solo para pizzas tamaño Dorino ($19.999), domicilio
              gratis incluido en esa primera compra, en Mosquera, Funza y Madrid. Vigente hasta
              finales de diciembre de 2026.
            </p>
          </div>

          <LeadCapture view="promo" initiallyRegistered={initiallyRegistered} />

          <div className="relative hidden aspect-[4/3] w-full max-w-content overflow-hidden rounded-panel border border-brand-oro/30 shadow-e3 sm:block">
            <Image
              src="/pizzas/peperoni.webp"
              alt="Pizza artesanal horneada al horno de piedra de Pizza Dorada"
              fill
              sizes="(min-width: 1024px) 576px, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        <footer className="border-t border-brand-oro/25 pt-md text-center">
          <p className="type-body-sm text-inverse-on-surface/60">
            © 2026 Pizza Dorada · Mosquera · Funza · Madrid
          </p>
        </footer>
      </IntroReveal>
    </main>
  );
}
