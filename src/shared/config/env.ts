/**
 * Lectura centralizada de variables de entorno del servidor.
 * Nunca exponer estas variables con prefijo NEXT_PUBLIC_.
 */

/** Devuelve la variable o lanza un error claro si falta. */
export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value || value.trim() === '') {
    throw new Error(`Falta configurar la variable de entorno ${name}`);
  }
  return value;
}

/** Devuelve la variable o `null` si no está definida. */
export function optionalEnv(name: string): string | null {
  const value = process.env[name];
  return value && value.trim() !== '' ? value : null;
}
