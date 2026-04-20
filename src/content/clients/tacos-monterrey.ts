import type { ClientSite } from '../../types/client';

export const tacosMonterrey: ClientSite = {
	slug: 'tacos-monterrey',
	brandName: 'Tacos Monterrey',
	tagline: 'Sabor regio en cada tortilla',
	heroDescription:
		'Trompo al punto, carne asada jugosa y salsa casera. Pide en minutos y disfruta tacos estilo Monterrey.',
	whatsappUrl: 'https://wa.me/528112345678',
	mapsUrl: 'https://maps.google.com',
	features: ['Tortillas recien hechas', 'Entrega rapida en zona centro', 'Ingredientes frescos todos los dias'],
	menuItems: [
		{ name: 'Taco de Trompo', description: 'Carne al trompo con pina y cebolla', price: '$28' },
		{ name: 'Taco de Bistec', description: 'Bistec a la plancha con guacamole', price: '$32' },
		{ name: 'Gringa Especial', description: 'Trompo, queso y tortilla de harina', price: '$65' },
	],
	testimonials: [
		{ name: 'Andrea G.', comment: 'Excelente sabor y super rapidos para entregar.' },
		{ name: 'Luis M.', comment: 'El trompo esta brutal, de los mejores de Monterrey.' },
	],
	branches: [
		{ name: 'Sucursal Centro', address: 'Av. Juarez 120, Monterrey', schedule: 'Lun-Dom 6:00 pm - 1:00 am' },
		{
			name: 'Sucursal Cumbres',
			address: 'Paseo de los Leones 2500, Monterrey',
			schedule: 'Lun-Dom 5:00 pm - 12:30 am',
		},
	],
	promotions: [
		{ title: 'Martes de Trompo', description: '2x1 en taco de trompo de 7 pm a 10 pm.' },
		{ title: 'Combo Familiar', description: '20 tacos + 2 litros de agua fresca por $499.' },
	],
};
