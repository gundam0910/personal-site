import { projects } from "../data/projects";

const COVER_CLASSES = ["c1", "c2", "c3", "c4", "c5", "c6"];

export function Projects() {
	return (
		<section id="projects" className="sec">
			<div className="wrap">
				<h2 className="sec-title">
					<span className="mark">Selected</span> Work
				</h2>
				<div className="proj-grid">
					{projects.map((p, i) => (
						<article className="proj" key={p.slug}>
							<div className={`cover ${COVER_CLASSES[i % COVER_CLASSES.length]}`}>
								<span className="art-id">
									{`art_00${i + 1}`} · <span className="todo">◊</span>
								</span>
							</div>
							<div className="proj-body">
								<h3>{p.name}</h3>
								<p className="one">{p.summary}</p>
								<p className="impact">{p.impact}</p>
								<div className="tagrow">
									{p.tags.map((tag) => (
										<span key={tag}>{tag}</span>
									))}
									{p.internal && <span className="internal">access :: internal</span>}
									{p.links?.map((link) => (
										<a key={link.url} href={link.url} target="_blank" rel="noreferrer">
											{link.label} ↗
										</a>
									))}
								</div>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
