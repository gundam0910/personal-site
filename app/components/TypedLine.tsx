import { useEffect, useRef, useState } from "react";

const TYPE_MS = 50;
const DELETE_MS = 26;
const HOLD_MS = 1900;
const GAP_MS = 420;

// The typed line animates unconditionally (owner's call — matches the
// Pofology reference; the site no longer gates motion on
// prefers-reduced-motion).
export function TypedLine({ phrases }: { phrases: string[] }) {
	const [text, setText] = useState(phrases[0] ?? "");
	const timer = useRef<number | undefined>(undefined);

	useEffect(() => {
		if (phrases.length <= 1) return;
		let phrase = 0;
		let char = phrases[0].length;
		let deleting = true;
		const tick = (): void => {
			if (deleting) {
				char--;
				setText(phrases[phrase].slice(0, char));
				if (char === 0) {
					deleting = false;
					phrase = (phrase + 1) % phrases.length;
					timer.current = window.setTimeout(tick, GAP_MS);
					return;
				}
				timer.current = window.setTimeout(tick, DELETE_MS);
			} else {
				char++;
				setText(phrases[phrase].slice(0, char));
				if (char === phrases[phrase].length) {
					deleting = true;
					timer.current = window.setTimeout(tick, HOLD_MS);
					return;
				}
				timer.current = window.setTimeout(tick, TYPE_MS);
			}
		};
		timer.current = window.setTimeout(tick, HOLD_MS);
		return () => window.clearTimeout(timer.current);
	}, [phrases]);

	return (
		<p className="typed-line">
			<span className="prompt">&gt;</span>
			<span className="typed">{text}</span>
			<span className="caret" aria-hidden="true" />
		</p>
	);
}
