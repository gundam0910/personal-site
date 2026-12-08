import { site } from "../data/site";
import { profile } from "../data/profile";
import { GithubMark, LinkedinMark, MailIcon } from "./icons";
import { TypedLine } from "./TypedLine";

export function Hero() {
	const positioning = profile.positioning;
	const prefix = "15+ years";

	return (
		<section className="hero" aria-label="Introduction" id="top">
			<div aria-hidden="true">
				<span className="shape mono sh-1">&lt;/&gt;</span>
				<span className="shape sh-2" />
				<span className="shape sh-3" />
				<span className="shape sh-4" />
				<span className="shape sh-5" />
				<span className="shape mono sh-6">&gt;_</span>
				<span className="shape sh-7" />
				<span className="shape sh-8" />
				<span className="shape sh-9" />
				<span className="shape mono sh-10">●</span>
			</div>

			<div className="wrap hero-inner">
				<div className="avatar-ring">
					<div className="avatar">
						<img
							src={profile.photo}
							alt={profile.name}
							width={320}
							height={320}
							fetchPriority="high"
						/>
						<span className="avatar-label">github avatar · swap ◊</span>
					</div>
					<span className="avatar-status" title="Available" />
				</div>

				<h1>{profile.name}</h1>
				<TypedLine phrases={site.typedPhrases} />
				<p className="pos-line">
					{positioning.startsWith(prefix) ? (
						<>
							<b>{prefix}</b>
							{positioning.slice(prefix.length)}
						</>
					) : (
						positioning
					)}
				</p>

				<div className="social-row">
					<a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
						<GithubMark />
					</a>
					<a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
						<LinkedinMark />
					</a>
					<a href={`mailto:${profile.email}`} aria-label="Email">
						<MailIcon />
					</a>
				</div>

				<div className="cta-row">
					<a className="pill pill-solid" href="#contact">
						Get in touch
					</a>
					{profile.resumeReady && (
						<a className="pill pill-ghost" href="/resume.pdf">
							Download résumé
						</a>
					)}
				</div>

				<div className="scroll-hint" aria-hidden="true">
					<div className="mouse" />
					<span>scroll down</span>
				</div>
			</div>
		</section>
	);
}
