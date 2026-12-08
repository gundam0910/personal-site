import { redirect } from "react-router";
import type { Route } from "./+types/legacy-redirects";

// Pre-redesign page URLs become cacheable 301s to their home-section anchors,
// so old shared links (and search equity) keep working.
const anchors: Record<string, string> = {
	about: "about",
	experience: "experience",
	projects: "projects",
	contact: "contact",
};

export async function loader({ params }: Route.LoaderArgs) {
	const anchor = anchors[params.legacy ?? ""];
	if (!anchor) {
		throw new Response("Not Found", { status: 404 });
	}
	return redirect(`/#${anchor}`, 301);
}
