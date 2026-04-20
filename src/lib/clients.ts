import { clients, clientsBySlug } from '../content/clients';

export function getClientPaths() {
	return clients.map((client) => ({ params: { cliente: client.slug } }));
}

export function getClientBySlug(slug: string) {
	return clientsBySlug.get(slug);
}
