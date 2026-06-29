const projects = [
	{
		index: "01",
		title: "Moonstone",
		description:
			"A deliberately minimal time tracker for consultants who hate time tracking. Log work in seconds, see where the week went.",
		link: "https://moonstone-tracker.com",
		domain: "moonstone-tracker.com",
		tags: ["React", "Node.js", "Supabase", "Vercel", "Bootstrap"],
	},
	{
		index: "02",
		title: "WA Fish Stock Notifier",
		description:
			"Email alerts when Washington lakes get stocked with fish — scrapes WDFW stocking reports so anglers don't have to.",
		link: "https://wa-fish-stock-notifier.com",
		domain: "wa-fish-stock-notifier.com",
		tags: ["React", "Next.js", "Supabase", "Vercel", "Tailwind CSS"],
	},
];

export default function Projects() {
	return (
		<div className="mx-auto max-w-6xl px-6">
			<section className="pt-16 pb-12 md:pt-24 md:pb-20">
				<p className="section-label font-mono text-xs uppercase tracking-widest text-accent mb-8 animate-fade-up">
					02 — Projects
				</p>
				<h1 className="text-[clamp(2.5rem,13vw,8rem)] font-bold tracking-tighter leading-[0.95] animate-fade-up delay-1">
					Projects
				</h1>
				<p className="mt-6 md:mt-8 font-mono text-xs uppercase tracking-widest text-mid animate-fade-up delay-2">
					Personal work, built and shipped
				</p>
			</section>

			<ul>
				{projects.map(({ index, title, description, link, domain, tags }) => (
					<li key={title} className="border-t border-hairline">
						<a
							href={link}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`View ${title} project`}
							className="hover-row group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-8 md:py-14 px-2 -mx-2"
						>
							<div className="md:col-span-1">
								<span className="font-mono text-xs text-accent">
									{index}
								</span>
							</div>
							<div className="md:col-span-7">
								<h2 className="text-3xl md:text-5xl font-bold tracking-tighter group-hover:text-accent transition-colors">
									{title}{" "}
									<span aria-hidden="true" className="text-mid group-hover:text-accent transition-colors">
										&#8599;
									</span>
								</h2>
								<p className="mt-4 text-base md:text-lg text-mid leading-relaxed max-w-xl">
									{description}
								</p>
							</div>
							<div className="mt-2 md:mt-0 md:col-span-4 md:text-right">
								<p className="font-mono text-xs uppercase tracking-widest text-mid">
									{domain}
								</p>
								<ul className="mt-3 font-mono text-xs uppercase tracking-widest text-ink flex flex-wrap gap-2 md:justify-end">
									{tags.map((tag) => (
										<li key={tag}>
											<span className="skill-pill">{tag}</span>
										</li>
									))}
								</ul>
							</div>
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}
