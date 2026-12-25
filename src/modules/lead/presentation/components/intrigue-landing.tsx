import { BackgroundVideoSequence } from './background-video-sequence';
import {
  ChefHatIcon,
  CutterIcon,
  OvenIcon,
  PinIcon,
  SliceIcon,
  SparkIcon,
} from './campaign-icons';
import { IntroReveal } from './intro-reveal';
import { LeadCapture } from './lead-capture';

interface IntrigueLandingProps {
  readonly initiallyRegistered: boolean;
}

/** Estado A — antes de la revelación (18–23 dic, 7:00 p.m.). Sin logo ni nombre de marca. */
export function IntrigueLanding({ initiallyRegistered }: IntrigueLandingProps) {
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
        <section className="mx-auto flex w-full max-w-content flex-1 flex-col items-center justify-center gap-lg py-xl text-center">
          <p className="inline-flex items-center gap-sm type-label-md uppercase text-secondary-fixed-dim">
            <SparkIcon className="size-4 shrink-0" />
            El secreto se revelará pronto
            <SparkIcon className="size-4 shrink-0" />
          </p>

          <h1 className="type-display-lg-mobile text-inverse-on-surface md:type-display-lg">
            ¿YA VISTE LOS <span className="text-brand-oro">RAROS</span> QUE APARECIERON EN EL
            BARRIO?
          </h1>

          <p className="type-headline-sm text-inverse-on-surface/80">
            El secreto se revela muy pronto. Los que entren primero, ganan.
          </p>

          <div className="flex w-full items-center justify-center gap-md rounded-card bg-primary-container px-lg py-md text-center text-on-primary shadow-cta">
            <p className="type-title-lg">
              Regístrate gratis y desbloquea un beneficio especial en tu siguiente pedido.
            </p>
          </div>

          <p className="type-body-lg text-inverse-on-surface/75">
            Déjanos tus datos y te escribimos por WhatsApp para contarte el secreto y enviarte tu
            beneficio. Sin spam. Puedes darte de baja cuando quieras.
          </p>

          <ul aria-hidden="true" className="flex flex-wrap justify-center gap-sm">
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

          <LeadCapture view="intriga" initiallyRegistered={initiallyRegistered} />

          <p className="inline-flex items-center gap-xs type-title-md text-inverse-on-surface">
            <PinIcon className="size-5 shrink-0 text-brand-oro" />
            Disponible en Mosquera, Funza y Madrid.
          </p>
        </section>

        <footer className="border-t border-brand-oro/25 pt-md text-center">
          <p className="type-body-sm text-inverse-on-surface/60">
            El secreto se revela muy pronto. Los que entren primero, ganan. · Mosquera · Funza ·
            Madrid
          </p>
        </footer>
      </IntroReveal>
    </main>
  );
}
