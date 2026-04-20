import type { ClientSite } from '../../types/client';
import { tacosMonterrey } from './tacos-monterrey';

export const clients: ClientSite[] = [tacosMonterrey];

export const clientsBySlug = new Map(clients.map((client) => [client.slug, client]));
