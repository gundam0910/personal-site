import { ThemeToggle } from "./ThemeToggle";
import { site } from "../data/site";

export function Header() {
	return (
		<header className="site-head">
			<div className="wrap">
				<a className="logo" href="#top">
					Geoffrey<span className="dot">.</span>
				</a>
				<nav className="site-nav" aria-label="Sections">
					{site.nav.map((item) => (
						<a key={item.id} href={`/#${item.id}`}>
							{item.label}
						</a>
					))}
					<ThemeToggle />
				</nav>
			</div>
		</header>
	);
}
