"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
	{ href: "/", label: "About" },
	{ href: "/projects", label: "Projects" },
	{ href: "/professional", label: "Professional" },
	{ href: "/more", label: "More" },
];

export default function Nav() {
	const pathname = usePathname();
	const [open, setOpen] = useState(false);

	const isActive = (href) =>
		href === "/" ? pathname === "/" : pathname.startsWith(href);

	useEffect(() => {
		setOpen(false);
	}, [pathname]);

	useEffect(() => {
		if (!open) return;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [open]);

	return (
		<>
			<header
				className={`sticky top-0 z-50 border-b border-hairline ${
					open ? "bg-paper" : "bg-paper/80 backdrop-blur-md"
				}`}
			>
				<div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
					<Link
						href="/"
						onClick={() => setOpen(false)}
						className="text-xl font-bold tracking-tighter transition-colors hover:text-accent"
					>
						Brad Hendrickson<span className="text-accent">.</span>
					</Link>

					<nav
						className="hidden md:flex items-center gap-8"
						aria-label="Primary"
					>
						{links.map(({ href, label }) => (
							<Link
								key={href}
								href={href}
								data-active={isActive(href)}
								className={`nav-link font-mono text-xs uppercase tracking-widest transition-colors ${
									isActive(href)
										? "text-accent"
										: "text-ink hover:text-accent"
								}`}
							>
								{label}
							</Link>
						))}
					</nav>

					<button
						type="button"
						className="md:hidden font-mono text-xs uppercase tracking-widest py-2 -my-2"
						onClick={() => setOpen((o) => !o)}
						aria-label="Toggle navigation menu"
						aria-expanded={open}
						aria-controls="mobile-nav"
					>
						{open ? "Close" : "Menu"}
					</button>
				</div>
			</header>

			{open && (
				<nav
					id="mobile-nav"
					className="md:hidden fixed inset-0 z-40 flex flex-col bg-paper pt-16 overscroll-contain overflow-y-auto"
					aria-label="Mobile"
				>
					{links.map(({ href, label }, i) => (
						<Link
							key={href}
							href={href}
							onClick={() => setOpen(false)}
							className="flex items-baseline gap-4 px-6 py-6 border-b border-hairline"
						>
							<span className="font-mono text-xs text-accent">
								0{i + 1}
							</span>
							<span
								className={`text-3xl font-bold tracking-tighter ${
									isActive(href) ? "text-accent" : "text-ink"
								}`}
							>
								{label}
							</span>
						</Link>
					))}
				</nav>
			)}
		</>
	);
}
