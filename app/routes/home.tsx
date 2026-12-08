import type { Route } from "./+types/home";
import { PageLayout } from "../components/PageLayout";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Experience } from "../components/Experience";
import { Projects } from "../components/Projects";
import { Recognition } from "../components/Recognition";
import { Contact } from "../components/Contact";
import { profile } from "../data/profile";

const SITE_URL = "https://geoff-ayap.site";
const OG_IMAGE = `${SITE_URL}/og.png`;

export function meta({}: Route.MetaArgs) {
	return [
		{ title: `${profile.name} — ${profile.role}` },
		{ name: "description", content: profile.positioning },
		{ property: "og:title", content: `${profile.name} — ${profile.role}` },
		{ property: "og:description", content: profile.positioning },
		{ property: "og:type", content: "website" },
		{ property: "og:url", content: `${SITE_URL}/` },
		{ property: "og:image", content: OG_IMAGE },
		{ property: "og:image:width", content: "1200" },
		{ property: "og:image:height", content: "630" },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: `${profile.name} — ${profile.role}` },
		{ name: "twitter:description", content: profile.positioning },
		{ name: "twitter:image", content: OG_IMAGE },
	];
}

export const links: Route.LinksFunction = () => [
	{ rel: "canonical", href: `${SITE_URL}/` },
];

const personJsonLd = JSON.stringify({
	"@context": "https://schema.org",
	"@type": "Person",
	name: profile.name,
	jobTitle: profile.role,
	url: `${SITE_URL}/`,
	email: `mailto:${profile.email}`,
	sameAs: [profile.github, profile.linkedin],
});

export default function Home() {
	return (
		<PageLayout>
			<Hero />
			<About />
			<Experience />
			<Projects />
			<Recognition />
			<Contact />
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: personJsonLd }}
			/>
		</PageLayout>
	);
}
