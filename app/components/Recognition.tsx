import { trainings } from "../data/trainings";

export function Recognition() {
	return (
		<section id="recognition" className="sec">
			<div className="wrap">
				<h2 className="sec-title">
					<span className="mark">Conferences</span> &amp; Awards
				</h2>
				<div className="recog-grid">
					{trainings.map((t) => (
						<div className="recog" key={t.name}>
							<span className="yr">{t.year}</span>
							<h3>{t.name}</h3>
							<p className="loc">{t.location}</p>
							{t.achievement && (
								<span className="award">
									<i />
									{t.achievement}
								</span>
							)}
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
