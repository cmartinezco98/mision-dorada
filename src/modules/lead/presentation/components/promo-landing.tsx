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
        </header>

        <section className="mx-auto flex w-full max-w-content flex-1 flex-col items-center justify-center gap-lg py-xl text-center">
          <span className="inline-flex min-h-10 items-center gap-sm rounded-full bg-secondary-container px-md py-sm type-label-md uppercase text-on-secondary-container shadow-gold-inset">
            <SparkIcon className="size-4" />
            Obtén tu promoción
            <SparkIcon className="size-4" />
          </span>

          <p className="inline-flex items-center gap-sm type-label-md uppercase text-secondary-fixed-dim">
            <PinIcon className="size-4 shrink-0" />
            Ya llegó · Mosquera · Funza · Madrid
          </p>

          <h1 className="type-display-lg-mobile text-inverse-on-surface md:type-display-lg">
            Llegó <span className="text-brand-oro">Pizza Dorada</span>
            <br />
            Sabor artesanal recién salida del horno hasta tu puerta.
          </h1>

          <p className="type-title-lg text-inverse-on-surface">
            Únete a la <span className="text-brand-oro">Lista Dorada</span> para acceder a{' '}
            <span className="text-brand-oro">ofertas especiales</span> y disfrutar tu siguiente
            pedido con <span className="text-brand-oro">domicilio gratis</span> en Mosquera, Funza
            y Madrid.
          </p>

          <LeadCapture view="promo" initiallyRegistered={initiallyRegistered} />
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
