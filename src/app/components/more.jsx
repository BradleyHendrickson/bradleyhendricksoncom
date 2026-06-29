const links = [
	{
		index: "01",
		title: "3D Printing",
		description:
			"Functional 3D models and printable designs, published on Printables.",
		url: "https://www.printables.com/@BradH97_1804143",
		domain: "printables.com",
	},
	{
		index: "02",
		title: "Game Development",
		description:
			"Games and prototypes shipped through game jams, published as breadclip on itch.io.",
		url: "https://breadclip.itch.io/",
		domain: "breadclip.itch.io",
	},
];

export default function More() {
	return (
		<div className="mx-auto max-w-6xl px-6">
			<section className="pt-16 pb-12 md:pt-24 md:pb-20">
				<p className="section-label font-mono text-xs uppercase tracking-widest text-accent mb-8 animate-fade-up">
					04 — More
				</p>
				<h1 className="text-[clamp(2.5rem,13vw,8rem)] font-bold tracking-tighter leading-[0.95] animate-fade-up delay-1">
					More
				</h1>
				<p className="mt-6 md:mt-8 font-mono text-xs uppercase tracking-widest text-mid animate-fade-up delay-2">
					Independent work in 3D design and game development
				</p>
			</section>

			<ul>
				{links.map(({ index, title, description, url, domain }) => (
					<li key={title} className="border-t border-hairline">
						<a
							href={url}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`Visit ${domain}`}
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
							</div>
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}
