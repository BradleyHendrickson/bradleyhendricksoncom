import Link from "next/link";

const contactLinks = [
	{ href: "mailto:bradley.hendrickson6@gmail.com", label: "Email" },
	{ href: "https://github.com/BradleyHendrickson", label: "GitHub" },
	{ href: "https://www.linkedin.com/in/b-hendrickson/", label: "LinkedIn" },
];

const navLinks = [
	{ href: "/", label: "About" },
	{ href: "/projects", label: "Projects" },
	{ href: "/professional", label: "Professional" },
	{ href: "/more", label: "More" },
];

export default function Footer() {
	return (
		<footer className="border-t border-hairline mt-24 relative overflow-hidden">
			<div
				className="absolute inset-0 pointer-events-none opacity-[0.03] flex items-center justify-center"
				aria-hidden="true"
			>
				<span className="text-[clamp(6rem,20vw,14rem)] font-bold tracking-tighter select-none">
					BH
				</span>
			</div>
			<div className="relative mx-auto max-w-6xl px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
				<div>
					<p className="font-mono text-xs uppercase tracking-widest text-mid mb-4">
						Contact
					</p>
					<ul className="space-y-2">
						{contactLinks.map(({ href, label }) => (
							<li key={label}>
								<a
									href={href}
									target="_blank"
									rel="noopener noreferrer"
									className="text-sm font-medium hover:text-accent transition-colors"
								>
									{label} <span aria-hidden="true">&#8599;</span>
								</a>
							</li>
						))}
					</ul>
				</div>

				<div>
					<p className="font-mono text-xs uppercase tracking-widest text-mid mb-4">
						Index
					</p>
					<ul className="space-y-2">
						{navLinks.map(({ href, label }) => (
							<li key={href}>
								<Link
									href={href}
									className="text-sm font-medium hover:text-accent transition-colors"
								>
									{label}
								</Link>
							</li>
						))}
					</ul>
				</div>

				<div>
					<p className="font-mono text-xs uppercase tracking-widest text-mid mb-4">
						Colophon
					</p>
					<p className="text-sm text-mid leading-relaxed">
						Set in Inter &amp; Geist Mono.
						<br />
						Built with Next.js.
						<br />
						Battle Ground, WA.
					</p>
				</div>
			</div>

			<div className="border-t border-hairline">
				<div className="mx-auto max-w-6xl px-6 py-4 flex justify-between font-mono text-xs text-mid">
					<span>&copy; {new Date().getFullYear()} Brad Hendrickson</span>
					<span>45.78&deg; N, 122.53&deg; W</span>
				</div>
			</div>
		</footer>
	);
}
