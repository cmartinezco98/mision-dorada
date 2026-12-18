import Image from 'next/image';
import { PinIcon, SparkIcon } from './campaign-icons';
import { LeadCapture } from './lead-capture';

interface PromoLandingProps {
  readonly initiallyRegistered: boolean;
}

/** Estado B — desde la revelación (23 dic, 7:00 p.m. en adelante). */
export function PromoLanding({ initiallyRegistered }: PromoLandingProps) {
  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-surface text-on-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-secondary-container/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/2 size-72 rounded-full bg-primary-fixed/40 blur-3xl"
      />

      <div className="relative mx-auto flex w-full max-w-page flex-1 flex-col px-margin py-lg md:px-margin-desktop md:py-xl">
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
            <span className="type-headline-sm text-brand-cafe">Pizza Dorada</span>
          </span>
          <span className="inline-flex min-h-10 items-center gap-sm rounded-full bg-secondary-container px-md py-sm type-label-md uppercase text-on-secondary-container shadow-gold-inset">
            <SparkIcon className="size-4" />
            Promo de lanzamiento
          </span>
        </header>

        <div className="grid flex-1 items-center gap-xl py-xl lg:grid-cols-2 lg:gap-2xl">
          <section className="flex max-w-content flex-col gap-lg">
            <p className="inline-flex items-center gap-sm type-label-md uppercase text-primary-container">
              <PinIcon className="size-4 shrink-0" />
              Ya llegó · Mosquera · Funza · Madrid
            </p>

            <h1 className="type-display-lg-mobile text-brand-cafe md:type-display-lg">
              LLEGÓ PIZZA DORADA. Y TU PRIMERA PIZZA TIENE{' '}
              <span className="text-primary-container">DOMICILIO GRATIS</span>.
            </h1>

            <p className="type-title-lg text-on-surface">
              Tu primera Pizza Dorada por{' '}
              <span className="text-primary-container">$19.999</span> con domicilio GRATIS. Solo
              por registrarte en la lista dorada.
            </p>

            <div className="flex flex-col gap-xs rounded-card border border-brand-oro/40 bg-brand-crema-oscura p-lg shadow-gold-inset">
              <p className="type-label-lg uppercase text-brand-cafe">
                Condiciones de la promoción
              </p>
              <p className="type-body-md text-on-surface-variant">
                Aplica solo a la primera compra, solo para pizzas tamaño Dorino ($19.999), domicilio
                gratis incluido en esa primera compra, en Mosquera, Funza y Madrid. Vigente hasta
                finales de diciembre de 2026.
              </p>
            </div>

            <div className="relative hidden aspect-[4/3] w-full overflow-hidden rounded-panel border border-outline-variant shadow-e2 sm:block">
              <Image
                src="/pizzas/peperoni.webp"
                alt="Pizza artesanal horneada al horno de piedra de Pizza Dorada"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          </section>

          <section aria-label="Registro a la lista dorada" className="w-full lg:justify-self-end">
            <div className="mb-md flex flex-col gap-xs">
              <p className="type-label-md uppercase text-primary-container">
                Tu promoción te espera
              </p>
              <h2 className="type-headline-sm text-brand-cafe">
                Regístrate y reclama tu beneficio
              </h2>
            </div>
            <LeadCapture view="promo" initiallyRegistered={initiallyRegistered} />
          </section>
        </div>

        <footer className="border-t border-outline-variant pt-md">
          <p className="type-body-sm text-on-surface-variant">
            © 2026 Pizza Dorada · Mosquera · Funza · Madrid
          </p>
        </footer>
      </div>
    </main>
  );
}
