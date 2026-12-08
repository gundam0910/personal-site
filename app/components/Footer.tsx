import { GithubMark, LinkedinMark, MailIcon } from "./icons";
import { profile } from "../lib/data";

export function Footer() {
	return (
		<footer className="border-t border-base-300">
			<div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
				<div className="eyebrow text-xs uppercase tracking-widest text-base-content/50">
					© {new Date().getFullYear()} {profile.name} · built with React Router
				</div>
				<div className="flex items-center gap-3">
					<a
						href={profile.github}
						target="_blank"
						rel="noreferrer"
						aria-label="GitHub"
						className="btn btn-ghost btn-sm btn-circle"
					>
						<GithubMark />
					</a>
					<a
						href={profile.linkedin}
						target="_blank"
						rel="noreferrer"
						aria-label="LinkedIn"
						className="btn btn-ghost btn-sm btn-circle"
					>
						<LinkedinMark />
					</a>
					<a
						href={`mailto:${profile.email}`}
						aria-label="Email"
						className="btn btn-ghost btn-sm btn-circle"
					>
						<MailIcon />
					</a>
				</div>
			</div>
		</footer>
	);
}
