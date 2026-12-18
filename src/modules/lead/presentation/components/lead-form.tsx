'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { campaignConfig } from '@/shared/config/campaign';
import { cn } from '@/shared/lib/cn';
import type { CampaignView } from '../../domain/campaign';
import {
  validateLead,
  type LeadField,
  type LeadFieldErrors,
  type LeadInput,
} from '../../domain/lead';
import { submitLead } from '../actions/register-lead';
import { track } from '../lib/track';
import { SparkIcon } from './campaign-icons';

interface LeadFormProps {
  readonly view: CampaignView;
  readonly onRegistered: () => void;
}

interface TrackingParams {
  readonly utmSource: string | null;
  readonly utmMedium: string | null;
  readonly utmCampaign: string | null;
  readonly utmContent: string | null;
  readonly utmTerm: string | null;
  readonly qrPunto: string | null;
}

const EMPTY_TRACKING: TrackingParams = {
  utmSource: null,
  utmMedium: null,
  utmCampaign: null,
  utmContent: null,
  utmTerm: null,
  qrPunto: null,
};

const TRACKING_STORAGE_KEY = 'md_tracking';
const FIELD_ORDER: readonly LeadField[] = ['nombre', 'telefono', 'correo', 'autorizacion'];
const INPUT_BASE =
  'min-h-12 w-full rounded-control border bg-brand-crema-oscura/90 px-md py-sm type-body-lg text-on-secondary-fixed placeholder:text-on-secondary-fixed-variant/60 transition-shadow duration-150 focus:border-brand-oro focus:shadow-gold-focus focus:outline-none';

function asNullableString(value: unknown): string | null {
  return typeof value === 'string' && value.trim() !== '' ? value : null;
}

/** Lee UTMs y `punto` de la URL; si no vienen, recupera los de la sesión. */
function readTrackingParams(): TrackingParams {
  try {
    const search = new URLSearchParams(window.location.search);
    const fromUrl: TrackingParams = {
      utmSource: asNullableString(search.get('utm_source')),
      utmMedium: asNullableString(search.get('utm_medium')),
      utmCampaign: asNullableString(search.get('utm_campaign')),
      utmContent: asNullableString(search.get('utm_content')),
      utmTerm: asNullableString(search.get('utm_term')),
      qrPunto: asNullableString(search.get('punto')),
    };

    if (Object.values(fromUrl).some((value) => value !== null)) {
      window.sessionStorage.setItem(TRACKING_STORAGE_KEY, JSON.stringify(fromUrl));
      return fromUrl;
    }

    const storedRaw = window.sessionStorage.getItem(TRACKING_STORAGE_KEY);
    if (storedRaw) {
      const stored: unknown = JSON.parse(storedRaw);
      if (typeof stored === 'object' && stored !== null) {
        const record = stored as Record<string, unknown>;
        return {
          utmSource: asNullableString(record.utmSource),
          utmMedium: asNullableString(record.utmMedium),
          utmCampaign: asNullableString(record.utmCampaign),
          utmContent: asNullableString(record.utmContent),
          utmTerm: asNullableString(record.utmTerm),
          qrPunto: asNullableString(record.qrPunto),
        };
      }
    }
  } catch {
    // URLSearchParams/sessionStorage no disponibles: seguimos sin UTMs.
  }
  return EMPTY_TRACKING;
}

/** Formulario de captura de leads de la Campaña 1 (Estado A y B). */
export function LeadForm({ view, onRegistered }: LeadFormProps) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [correo, setCorreo] = useState('');
  const [autorizacion, setAutorizacion] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<LeadFieldErrors>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const nombreRef = useRef<HTMLInputElement>(null);
  const telefonoRef = useRef<HTMLInputElement>(null);
  const correoRef = useRef<HTMLInputElement>(null);
  const autorizacionRef = useRef<HTMLInputElement>(null);

  const trackingRef = useRef<TrackingParams>(EMPTY_TRACKING);
  const startedRef = useRef(false);
  const mountedRef = useRef(false);

  useEffect(() => {
    trackingRef.current = readTrackingParams();
    if (!mountedRef.current) {
      mountedRef.current = true;
      track('page_view', { view });
    }
  }, [view]);

  function markStarted() {
    if (startedRef.current) return;
    startedRef.current = true;
    track('form_start', { view });
  }

  function focusFirstError(fieldErrors: LeadFieldErrors) {
    const first = FIELD_ORDER.find((field) => fieldErrors[field]);
    if (first === 'nombre') nombreRef.current?.focus();
    if (first === 'telefono') telefonoRef.current?.focus();
    if (first === 'correo') correoRef.current?.focus();
    if (first === 'autorizacion') autorizacionRef.current?.focus();
  }

  function clearError(field: LeadField) {
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const payload: LeadInput = {
      nombre,
      telefono,
      correo,
      autorizacion,
      honeypot,
      ...trackingRef.current,
    };

    const validation = validateLead(payload);
    if (!validation.ok) {
      setGeneralError(null);
      setErrors(validation.errors);
      focusFirstError(validation.errors);
      return;
    }

    setErrors({});
    setGeneralError(null);
    setSubmitting(true);
    track('form_submit', { view });

    try {
      const state = await submitLead(payload);
      if (state.ok) {
        track('lead_registrado', { view });
        onRegistered();
        return;
      }
      if (state.errors) {
        setErrors(state.errors);
        focusFirstError(state.errors);
      }
      if (state.message) {
        setGeneralError(state.message);
      }
    } catch {
      setGeneralError(
        'No pudimos conectar con el servidor. Revisa tu conexión e intenta de nuevo.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  const buttonLabel = view === 'promo' ? 'QUIERO MI PROMOCIÓN' : 'QUIERO ENTRAR A LA LISTA DORADA';
  const politicaHref = campaignConfig.politicaDatosUrl;

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-label="Formulario Lista Dorada"
      className="flex flex-col gap-sm sm:gap-md"
    >
      {generalError ? (
        <p
          role="alert"
          className="rounded-control border border-error/40 bg-error-container px-md py-sm type-body-md text-on-error-container"
        >
          {generalError}
        </p>
      ) : null}

      {/* Honeypot anti-bot: invisible para personas, ignorado por el servidor si viene vacío. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="md-empresa">Empresa</label>
        <input
          id="md-empresa"
          name="empresa"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-xs">
        <label htmlFor="md-nombre" className="type-label-lg text-brand-cafe">
          Nombre completo
        </label>
        <input
          ref={nombreRef}
          id="md-nombre"
          name="nombre"
          type="text"
          autoComplete="name"
          maxLength={80}
          required
          value={nombre}
          disabled={submitting}
          onFocus={markStarted}
          onChange={(event) => {
            setNombre(event.target.value);
            clearError('nombre');
          }}
          aria-invalid={errors.nombre ? true : undefined}
          aria-describedby={errors.nombre ? 'md-nombre-error' : undefined}
          placeholder="Tu nombre y apellido"
          className={cn(INPUT_BASE, errors.nombre ? 'border-error' : 'border-brand-oro/60')}
        />
        {errors.nombre ? (
          <p id="md-nombre-error" aria-live="polite" className="type-body-sm text-error">
            {errors.nombre}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-xs">
        <label htmlFor="md-telefono" className="type-label-lg text-brand-cafe">
          Teléfono (WhatsApp)
        </label>
        <div
          className={cn(
            'flex min-h-12 overflow-hidden rounded-control border bg-brand-crema-oscura/90 transition-shadow duration-150 focus-within:border-brand-oro focus-within:shadow-gold-focus',
            errors.telefono ? 'border-error' : 'border-brand-oro/60',
          )}
        >
          <span
            aria-hidden="true"
            className="flex items-center border-r border-brand-oro/40 bg-secondary-container px-md type-title-md text-brand-cafe"
          >
            +57
          </span>
          <input
            ref={telefonoRef}
            id="md-telefono"
            name="telefono"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            maxLength={12}
            required
            value={telefono}
            disabled={submitting}
            onFocus={markStarted}
            onChange={(event) => {
              setTelefono(event.target.value.replace(/[^\d\s]/g, ''));
              clearError('telefono');
            }}
            aria-invalid={errors.telefono ? true : undefined}
            aria-describedby={errors.telefono ? 'md-telefono-error' : 'md-telefono-hint'}
            placeholder="300 123 4567"
            className="min-h-12 w-full flex-1 bg-transparent px-md py-sm type-body-lg text-on-secondary-fixed placeholder:text-on-secondary-fixed-variant/60 focus:outline-none focus-visible:outline-none focus-visible:shadow-none"
          />
        </div>
        {errors.telefono ? (
          <p id="md-telefono-error" aria-live="polite" className="type-body-sm text-error">
            {errors.telefono}
          </p>
        ) : (
          <p id="md-telefono-hint" className="type-body-sm text-on-secondary-fixed-variant">
            Celular colombiano de 10 dígitos.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-xs">
        <label htmlFor="md-correo" className="type-label-lg text-brand-cafe">
          Correo electrónico
        </label>
        <input
          ref={correoRef}
          id="md-correo"
          name="correo"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={correo}
          disabled={submitting}
          onFocus={markStarted}
          onChange={(event) => {
            setCorreo(event.target.value);
            clearError('correo');
          }}
          aria-invalid={errors.correo ? true : undefined}
          aria-describedby={errors.correo ? 'md-correo-error' : undefined}
          placeholder="nombre@correo.com"
          className={cn(INPUT_BASE, errors.correo ? 'border-error' : 'border-brand-oro/60')}
        />
        {errors.correo ? (
          <p id="md-correo-error" aria-live="polite" className="type-body-sm text-error">
            {errors.correo}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-xs">
        <div className="flex items-start gap-sm">
          <input
            ref={autorizacionRef}
            id="md-autorizacion"
            name="autorizacion"
            type="checkbox"
            required
            checked={autorizacion}
            disabled={submitting}
            onChange={(event) => {
              setAutorizacion(event.target.checked);
              clearError('autorizacion');
            }}
            onFocus={markStarted}
            aria-invalid={errors.autorizacion ? true : undefined}
            aria-describedby={errors.autorizacion ? 'md-autorizacion-error' : undefined}
            className="mt-0.5 size-6 shrink-0 cursor-pointer accent-brand-cafe"
          />
          <label htmlFor="md-autorizacion" className="cursor-pointer type-body-md text-on-secondary-fixed">
            Autorizo el tratamiento de mis datos personales conforme a la Ley 1581 de 2012 y a la{' '}
            <a
              href={politicaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="type-title-md text-primary-container underline underline-offset-2"
            >
              política de tratamiento de datos de Pizza Dorada
            </a>
            .
          </label>
        </div>
        {errors.autorizacion ? (
          <p id="md-autorizacion-error" aria-live="polite" className="type-body-sm text-error">
            {errors.autorizacion}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={submitting || !autorizacion}
        aria-busy={submitting}
        title={!autorizacion ? 'Autoriza el tratamiento de datos para continuar' : undefined}
        className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-sm rounded-control bg-primary-container px-lg py-sm text-center type-title-md uppercase text-on-primary shadow-cta transition-colors duration-150 hover:bg-primary active:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-oro disabled:cursor-not-allowed disabled:opacity-70 sm:min-h-13 sm:py-md"
      >
        {submitting ? 'ENVIANDO…' : buttonLabel}
      </button>

      <p className="type-body-sm text-on-secondary-fixed-variant">
        Al registrarte aceptas la{' '}
        <a
          href={politicaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-primary-container"
        >
          política de tratamiento de datos
        </a>
        . Solo te escribiremos para contarte el secreto y enviarte la promoción de lanzamiento.
      </p>

      {view === 'intriga' ? (
        <p className="hidden items-start gap-xs rounded-control border border-brand-oro/50 bg-secondary-container px-md py-sm type-body-sm text-brand-cafe sm:flex">
          <SparkIcon className="mt-0.5 size-4 shrink-0" />
          Es gratis, rápido y sin spam. Puedes darte de baja cuando quieras.
        </p>
      ) : null}
    </form>
  );
}
