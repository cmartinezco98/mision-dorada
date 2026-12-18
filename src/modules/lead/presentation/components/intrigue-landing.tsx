import {
  ChefHatIcon,
  CutterIcon,
  OvenIcon,
  PinIcon,
  SealIcon,
  SliceIcon,
  SparkIcon,
} from './campaign-icons';
import { LeadCapture } from './lead-capture';

interface IntrigueLandingProps {
  readonly initiallyRegistered: boolean;
}

/** Estado A — antes de la revelación (18–23 dic, 7:00 p.m.). Sin logo ni nombre de marca. */
export function IntrigueLanding({ initiallyRegistered }: IntrigueLandingProps) {
  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-gradient-to-br from-brand-cafe via-inverse-surface to-brand-cafe text-inverse-on-surface">
      {/* Ambiente nocturno: brillos dorados tenues, resplandor rojizo y anillos. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-brand-oro/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/3 size-80 rounded-full bg-primary-container/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-1/4 size-80 rounded-full border-[12px] border-brand-oro/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-inverse-surface/30"
      />

      <div className="relative mx-auto flex w-full max-w-page flex-1 flex-col px-margin py-lg md:px-margin-desktop md:py-xl">
        <header className="flex flex-wrap items-center justify-between gap-sm">
          <span className="inline-flex min-h-10 items-center gap-sm rounded-full bg-secondary-container px-md py-sm type-label-md uppercase text-on-secondary-container shadow-gold-inset">
            <SealIcon className="size-5" />
            Lista Dorada
          </span>
          <span className="type-label-md uppercase text-inverse-on-surface/70">
            Mosquera · Funza · Madrid
          </span>
        </header>

        <div className="grid flex-1 items-center gap-xl py-xl lg:grid-cols-2 lg:gap-2xl">
          <section className="flex max-w-content flex-col gap-lg">
            <p className="inline-flex items-center gap-sm type-label-md uppercase text-secondary-fixed-dim">
              <SparkIcon className="size-4 shrink-0" />
              El secreto se revela el 23 de diciembre · 7:00 p.m.
            </p>

            <h1 className="type-display-lg-mobile text-inverse-on-surface md:type-display-lg">
              ¿YA VISTE LOS <span className="text-brand-oro">RAROS</span> QUE APARECIERON EN EL
              BARRIO?
            </h1>

            <p className="type-headline-sm text-inverse-on-surface/80">
              El secreto se revela muy pronto. Los que entren primero, ganan.
            </p>

            <div className="flex items-start gap-md rounded-card bg-secondary-container px-lg py-md text-on-secondary-container shadow-gold-inset">
              <SealIcon className="mt-0.5 size-7 shrink-0" />
              <p className="type-title-lg">
                Regístrate gratis y desbloquea un beneficio especial en tu primera compra.
              </p>
            </div>

            <p className="type-body-lg text-inverse-on-surface/75">
              Déjanos tus datos y te escribimos por WhatsApp para contarte el secreto y enviarte tu
              beneficio. Sin spam. Puedes darte de baja cuando quieras.
            </p>

            <ul aria-hidden="true" className="flex flex-wrap gap-sm">
              {[
                { label: 'Gorro de chef', icon: <ChefHatIcon className="size-6" /> },
                { label: 'Porción', icon: <SliceIcon className="size-6" /> },
                { label: 'Horno', icon: <OvenIcon className="size-6" /> },
                { label: 'Cortadora', icon: <CutterIcon className="size-6" /> },
              ].map((item) => (
                <li
                  key={item.label}
                  className="grid size-12 place-items-center rounded-full border border-brand-oro/50 bg-surface-bright/5 text-secondary-fixed-dim shadow-dark"
                >
                  {item.icon}
                </li>
              ))}
            </ul>

            <p className="inline-flex items-center gap-xs type-title-md text-inverse-on-surface">
              <PinIcon className="size-5 shrink-0 text-brand-oro" />
              Disponible en Mosquera, Funza y Madrid.
            </p>
          </section>

          <section aria-label="Registro a la lista dorada" className="w-full lg:justify-self-end">
            <div className="mb-md flex flex-col gap-xs">
              <p className="type-label-md uppercase text-secondary-fixed-dim">
                Entra a la Lista Dorada
              </p>
              <h2 className="type-headline-sm text-inverse-on-surface">
                Regístrate en menos de un minuto
              </h2>
            </div>
            <LeadCapture view="intriga" initiallyRegistered={initiallyRegistered} />
          </section>
        </div>

        <footer className="border-t border-brand-oro/25 pt-md">
          <p className="type-body-sm text-inverse-on-surface/60">
            El secreto se revela muy pronto. Los que entren primero, ganan. · Mosquera · Funza ·
            Madrid
          </p>
        </footer>
      </div>
    </main>
  );
}
