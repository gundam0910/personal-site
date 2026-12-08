import { useEffect, useState } from "react";

const STORAGE_KEY = "site-theme";

function readInitialTheme(): "light" | "dark" {
	const stored = window.localStorage.getItem(STORAGE_KEY);
	if (stored === "light" || stored === "dark") return stored;
	return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle() {
	const [theme, setTheme] = useState<"light" | "dark">("light");

	useEffect(() => {
		// The inline no-flash script has already set data-theme pre-paint; this
		// just syncs the button's state. Deferred a tick to keep the effect
		// free of synchronous state writes.
		const id = window.setTimeout(() => {
			const initial = readInitialTheme();
			document.documentElement.setAttribute("data-theme", initial);
			setTheme(initial);
		}, 0);
		return () => window.clearTimeout(id);
	}, []);

	function toggle() {
		const next = theme === "dark" ? "light" : "dark";
		document.documentElement.setAttribute("data-theme", next);
		window.localStorage.setItem(STORAGE_KEY, next);
		setTheme(next);
	}

	return (
		<button
			type="button"
			onClick={toggle}
			aria-label="Toggle light / dark theme"
			className="theme-btn"
		>
			{theme === "dark" ? "☼" : "☾"}
		</button>
	);
}
