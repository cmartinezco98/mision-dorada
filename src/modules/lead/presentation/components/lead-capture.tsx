'use client';

import { useState } from 'react';
import type { CampaignView } from '../../domain/campaign';
import { LeadForm } from './lead-form';
import { LeadSuccess } from './lead-success';

interface LeadCaptureProps {
  readonly view: CampaignView;
  readonly initiallyRegistered: boolean;
}

/**
 * Bloque interactivo del formulario. La cookie `md_registrado` se lee en
 * servidor; tras un registro exitoso el estado pasa a éxito sin recargar.
 */
export function LeadCapture({ view, initiallyRegistered }: LeadCaptureProps) {
  const [registered, setRegistered] = useState(initiallyRegistered);

  return (
    <div className="rounded-panel border border-brand-oro/30 bg-surface-container-lowest p-lg shadow-e3 md:p-xl">
      {registered ? (
        <LeadSuccess view={view} />
      ) : (
        <LeadForm view={view} onRegistered={() => setRegistered(true)} />
      )}
    </div>
  );
}
