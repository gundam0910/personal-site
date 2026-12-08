import { roles, type Role } from "../data/experience";
import { trainings } from "../data/trainings";

const STATUS_CLASS: Record<Role["status"], string> = {
	online: "c-on",
	shipped: "c-ship",
	"in-progress": "c-prog",
};
const STATUS_LABEL: Record<Role["status"], string> = {
	online: "online",
	shipped: "shipped",
	"in-progress": "in progress",
};
const CHIP_CLASS: Record<Role["status"], string> = {
	online: "t-on",
	shipped: "t-ship",
	"in-progress": "t-prog",
};
const CHIP_ICON: Record<Role["status"], string> = {
	online: "on",
	shipped: "ship",
	"in-progress": "prog",
};

export function Experience() {
	return (
		<section id="experience" className="sec">
			<div className="wrap">
				<h2 className="sec-title">
					<span className="mark">Experiences</span> <span className="dim">&amp; Trainings</span>
				</h2>
				<div className="xp-grid">
					<div>
						<p className="col-label">
							Experience <span className="cnt">· systems_log</span>
						</p>
						{roles.map((role) => (
							<article
								className={`xp-card ${STATUS_CLASS[role.status]}`}
								key={`${role.org}-${role.title}`}
							>
								<div className="meta">
									<span className="when">
										{role.period}
										{role.period.includes("tbd") && <span className="todo"> ◊</span>}
									</span>
									<span className={`chip ${CHIP_CLASS[role.status]}`}>
										<i className={CHIP_ICON[role.status]} />
										{STATUS_LABEL[role.status]}
									</span>
								</div>
								<h3>{role.project ?? role.title}</h3>
								<p className="org">
									<b>{role.org}</b>
									{role.project ? ` · ${role.title}` : ""}
								</p>
								<p className="desc">{role.summary}</p>
								{role.stack && (role.stack.frontend || role.stack.backend || role.stack.infra) && (
									<p className="stackline">
										{role.stack.frontend && (
											<>
												<b>FE</b> {role.stack.frontend}
											</>
										)}
										{role.stack.frontend && role.stack.backend && "  "}
										{role.stack.backend && (
											<>
												<b>BE</b> {role.stack.backend}
											</>
										)}
									</p>
								)}
							</article>
						))}
					</div>

					<div>
						<p className="col-label">Trainings &amp; Awards</p>
						{trainings.map((t) => (
							<article className={`xp-card ${t.achievement ? "c-on" : "c-ship"}`} key={t.name}>
								<div className="meta">
									<span className="when">{t.year}</span>
									{t.achievement ? (
										<span className="chip t-on">
											<i className="on" />
											award
										</span>
									) : (
										<span className="chip">training</span>
									)}
								</div>
								<h3>{t.name}</h3>
								<p className="org">{t.achievement ?? t.location}</p>
							</article>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
