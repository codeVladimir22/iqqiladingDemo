export interface Testimonial {
	name: string;
	comment: string;
}

export interface MenuItem {
	name: string;
	description: string;
	price: string;
}

export interface Branch {
	name: string;
	address: string;
	schedule: string;
}

export interface Promo {
	title: string;
	description: string;
}

export interface ClientSite {
	slug: string;
	brandName: string;
	tagline: string;
	whatsappUrl: string;
	mapsUrl: string;
	heroDescription: string;
	features: string[];
	menuItems: MenuItem[];
	testimonials: Testimonial[];
	branches: Branch[];
	promotions: Promo[];
}
