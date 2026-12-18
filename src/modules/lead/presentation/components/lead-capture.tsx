'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { CampaignView } from '../../domain/campaign';
import { playGoldenSound } from '../lib/golden-sound';
import { SparkIcon, VerifiedIcon } from './campaign-icons';
import { LeadForm } from './lead-form';
import { LeadSuccess } from './lead-success';

interface LeadCaptureProps {
  readonly view: CampaignView;
  readonly initiallyRegistered: boolean;
}

/**
 * CTA "Haz parte de la lista dorada" + modal accesible con formulario.
 * La cookie `md_registrado` se lee en servidor; si existe se muestra el
 * estado "ya registrado". Tras un registro exitoso el modal pasa a éxito.
 */
export function LeadCapture({ view, initiallyRegistered }: LeadCaptureProps) {
  const [registered, setRegistered] = useState(initiallyRegistered);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = 'md-modal-titulo';

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          playGoldenSound();
          setOpen(true);
        }}
        aria-haspopup="dialog"
        className="cta-buzz relative inline-flex min-h-13 w-full cursor-pointer items-center justify-center gap-sm overflow-hidden rounded-control border-2 border-brand-oro bg-gradient-to-br from-secondary-fixed via-secondary-container to-brand-oro/90 px-lg py-md text-center type-title-md uppercase text-brand-cafe shadow-cta transition-[filter] duration-150 hover:brightness-95 active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
      >
        <span
          aria-hidden="true"
          className="cta-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-surface-bright/70 to-transparent"
        />
        <VerifiedIcon className="relative size-5 shrink-0" />
        <span className="relative">HAZ PARTE DE LA LISTA DORADA</span>
      </button>

      {mounted && open
        ? createPortal(
            <div className="fixed inset-0 z-50 flex items-end justify-center p-md sm:items-center sm:p-lg">
              <div
                aria-hidden="true"
                onClick={() => setOpen(false)}
                className="absolute inset-0 animate-fade-in bg-inverse-surface/80 backdrop-blur-md"
              />

              {/* Boleto dorado: marco punteado, línea de perforación y panel crema. */}
              <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="ticket-modal relative flex w-full min-w-0 max-w-content flex-col rounded-modal border-2 border-brand-oro bg-gradient-to-br from-secondary-fixed/75 via-secondary-container/70 to-brand-oro/65 p-sm shadow-e3 backdrop-blur-md sm:p-md md:p-lg"
              >
                <span
                  aria-hidden="true"
                  className="ticket-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-surface-bright/50 to-transparent"
                />
                <div className="relative flex w-full flex-1 flex-col py-xs sm:py-sm md:py-md">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[1.25rem] border border-dashed border-brand-cafe/35"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-12 -right-10 size-36 rounded-full border-8 border-brand-cafe/10"
                  />

                  <div className="relative flex items-start justify-between gap-sm px-xs pb-sm sm:px-sm sm:pb-md">
                    <div className="flex flex-col items-start gap-xs">
                      <span className="inline-flex items-center gap-xs rounded-full border border-brand-cafe/30 bg-secondary-container px-sm py-xs type-label-sm uppercase text-brand-cafe sm:px-md">
                        <VerifiedIcon className="size-4 shrink-0" />
                        Lista Dorada
                      </span>
                      <h2 id={titleId} className="type-headline-sm text-brand-cafe">
                        {view === 'promo'
                          ? 'Regístrate y reclama tu beneficio'
                          : 'Regístrate en menos de un minuto y obtén tu beneficio'}
                      </h2>
                      <p className="hidden type-label-md uppercase text-on-secondary-fixed-variant sm:block">
                        {view === 'promo' ? 'Tu promoción te espera' : 'Entra a la Lista Dorada'}
                      </p>
                    </div>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Cerrar formulario"
                    className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-brand-cafe/30 bg-secondary-container text-brand-cafe transition-colors duration-150 hover:bg-secondary-fixed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="size-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </div>

                {/* Perforación del boleto */}
                <div aria-hidden="true" className="relative mb-sm flex items-center gap-sm px-sm sm:mb-md">
                  <span className="h-px flex-1 border-t border-dashed border-brand-cafe/40" />
                  <SparkIcon className="size-4 shrink-0 text-brand-cafe/70" />
                  <span className="h-px flex-1 border-t border-dashed border-brand-cafe/40" />
                </div>

                  <div className="relative px-xs pb-xs sm:px-sm sm:pb-sm">
                    {registered ? (
                      <LeadSuccess view={view} />
                    ) : (
                      <LeadForm view={view} onRegistered={() => setRegistered(true)} />
                    )}
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
