import { useState } from "react";
import { z } from "zod";
import { profile } from "../data/profile";
import { site } from "../data/site";
import { GithubMark, LinkedinMark } from "./icons";

const contactSchema = z.object({
	name: z.string().min(2, "Name is too short"),
	email: z.email("Enter a valid email"),
	message: z.string().min(10, "Message should be at least 10 characters"),
});

type FormState = "idle" | "submitting" | "success" | "error";
type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

export function Contact({
	formspreeIdOverride,
}: {
	formspreeIdOverride?: string | null;
}) {
	const formspreeId =
		formspreeIdOverride !== undefined ? formspreeIdOverride : site.formspreeId;
	const connected = formspreeId !== null && formspreeId !== "";
	const [errors, setErrors] = useState<FieldErrors>({});
	const [state, setState] = useState<FormState>("idle");

	async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (!connected) return;
		const formEl = e.currentTarget;
		const data = new FormData(formEl);
		const values = {
			name: String(data.get("name") ?? ""),
			email: String(data.get("email") ?? ""),
			message: String(data.get("message") ?? ""),
		};
		const result = contactSchema.safeParse(values);
		if (!result.success) {
			const fieldErrors: FieldErrors = {};
			for (const issue of result.error.issues) {
				fieldErrors[issue.path[0] as keyof FieldErrors] = issue.message;
			}
			setErrors(fieldErrors);
			return;
		}
		setErrors({});
		setState("submitting");
		try {
			// Formspree rejects JSON bodies carrying a browser Origin header
			// (HTTP 400 BAD_FORM_POST_REQUEST); urlencoded is their documented
			// Ajax shape and works from any origin.
			const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
				method: "POST",
				headers: { Accept: "application/json" },
				body: new URLSearchParams(result.data),
			});
			if (!res.ok) throw new Error("Request failed");
			setState("success");
			formEl.reset();
		} catch {
			setState("error");
		}
	}

	return (
		<section id="contact" className="sec">
			<div className="wrap">
				<h2 className="sec-title">
					<span className="mark">Get</span> In Touch
				</h2>
				<div className="contact-grid">
					<div className="contact-copy">
						<p className="lede">Let's talk about something that can't afford downtime.</p>
						<p>
							Open to remote roles, Philippine opportunities, and freelance or consulting work.
							Fastest route is email — I read everything.
						</p>
						<a className="big-mail" href={`mailto:${profile.email}`}>
							{profile.email}
						</a>
						<div className="channels">
							<a className="chan" href={profile.github} target="_blank" rel="noreferrer">
								<GithubMark /> GitHub <span className="arr">↗</span>
							</a>
							<a className="chan" href={profile.linkedin} target="_blank" rel="noreferrer">
								<LinkedinMark /> LinkedIn <span className="arr">↗</span>
							</a>
							{profile.resumeReady && (
								<a className="chan" href="/resume.pdf">
									Résumé ↓
								</a>
							)}
						</div>
					</div>

					<div className={`contact-form${connected ? "" : " pending"}`}>
						{!connected && <span className="form-badge">not yet connected ◊</span>}
						<form onSubmit={handleSubmit} noValidate>
							<div className="frow">
								<div className="fgroup">
									<label htmlFor="contact-name">Name</label>
									<input
										id="contact-name"
										name="name"
										type="text"
										placeholder="Your name"
										disabled={!connected}
									/>
									{errors.name && <p className="ferr">{errors.name}</p>}
								</div>
								<div className="fgroup">
									<label htmlFor="contact-email">Email</label>
									<input
										id="contact-email"
										name="email"
										type="email"
										placeholder="you@example.com"
										disabled={!connected}
									/>
									{errors.email && <p className="ferr">{errors.email}</p>}
								</div>
							</div>
							<div className="fgroup">
								<label htmlFor="contact-message">Message</label>
								<textarea
									id="contact-message"
									name="message"
									rows={5}
									placeholder="What are you working on?"
									disabled={!connected}
								/>
								{errors.message && <p className="ferr">{errors.message}</p>}
							</div>
							<button
								type="submit"
								className="pill pill-solid"
								disabled={!connected || state === "submitting"}
							>
								{state === "submitting" ? "Sending…" : "Send message"}
							</button>
							{state === "success" && (
								<p className="form-status ok">Message sent — I'll get back to you soon.</p>
							)}
							{state === "error" && (
								<p className="form-status err">
									Message didn't send — email {profile.email} directly.
								</p>
							)}
						</form>
					</div>
				</div>
			</div>
		</section>
	);
}
