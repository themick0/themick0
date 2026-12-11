import { fileURLToPath } from 'node:url';

export const cvSource = fileURLToPath(
  new URL('./cv/Peter_Mikheev_Senior_Software_Engineer', import.meta.url),
);
