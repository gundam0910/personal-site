import { profile } from "../data/profile";
import { site } from "../data/site";

const ICONS = ["⏱", "☑", "▤"];
const ICON_CLASSES = ["ic-a", "ic-t", "ic-b"];

export function About() {
	return (
		<section id="about" className="sec">
			<div className="wrap">
				<h2 className="sec-title">
					<span className="mark">About</span> Me
				</h2>
				<div className="about-grid">
					<div className="about-copy">
						<p>
							Hi! I'm <b>Geoffrey Ayap</b>, a senior software engineer based in the Philippines with{" "}
							<b>15+ years</b> building systems where "it mostly works" isn't good enough — core
							banking infrastructure, national government health platforms, and consumer-facing
							super-apps.
						</p>
						<p>
							My day-to-day sits across the stack: <b>React, Next.js, Angular</b> on the frontend;{" "}
							<b>Node.js and PHP (Laravel/Lumen)</b> on the backend; <b>PostgreSQL</b> underneath. I
							care more about shipping something maintainable and correct than chasing the newest
							framework.
						</p>
						<p>
							Currently with <b>98Labs Inc.</b>, open to remote / international roles, local
							opportunities, and freelance engagements — particularly fintech, govtech, or product
							engineering at scale.
						</p>
					</div>
					<div className="facts-card">
						<h3>
							<span>Quick facts</span>
							<span>read-only</span>
						</h3>
						<dl>
							<div className="fr">
								<dt>Location</dt>
								<dd>{profile.location}</dd>
							</div>
							<div className="fr">
								<dt>Focus</dt>
								<dd>{profile.focus}</dd>
							</div>
							<div className="fr">
								<dt>Availability</dt>
								<dd>
									<span className="dot" />
									{profile.availability}
								</dd>
							</div>
							<div className="fr">
								<dt>Core stack</dt>
								<dd>{profile.coreStack}</dd>
							</div>
							<div className="fr">
								<dt>GitHub</dt>
								<dd>member since {profile.githubSince}</dd>
							</div>
						</dl>
					</div>
				</div>

				<div className="stats-row">
					{site.stats.map((s, i) => (
						<div className="stat" key={s.label}>
							<span className={`ico ${ICON_CLASSES[i % ICON_CLASSES.length]}`}>
								{ICONS[i % ICONS.length]}
							</span>
							<div>
								<div className="num">{s.value}</div>
								<div className="lbl">{s.label}</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
