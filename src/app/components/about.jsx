const contacts = [
	{
		href: "mailto:bradley.hendrickson6@gmail.com",
		label: "Email",
		text: "bradley.hendrickson6@gmail.com",
	},
	{
		href: "https://github.com/BradleyHendrickson",
		label: "GitHub",
		text: "github.com/BradleyHendrickson",
	},
	{
		href: "https://www.linkedin.com/in/b-hendrickson/",
		label: "LinkedIn",
		text: "linkedin.com/in/b-hendrickson",
	},
];

const skillGroups = [
	{
		label: "Languages",
		items: ["JavaScript", "TypeScript", "C# / .NET", "T-SQL"],
	},
	{
		label: "Frameworks",
		items: ["React", "Next.js", "Node.js", "GraphQL", "RESTful APIs"],
	},
	{
		label: "Data",
		items: ["SQL Server", "PostgreSQL", "Supabase"],
	},
	{
		label: "Practices",
		items: ["Git", "GitHub", "Agile", "CI/CD"],
	},
];

const meta = [
	{ label: "Role", value: "Solutions Architect — Silvertrek Systems" },
	{ label: "Location", value: "Battle Ground, WA" },
	{ label: "Education", value: "B.Sc. Computer Science, Washington State University" },
];

export default function About() {
	return (
		<div className="mx-auto max-w-6xl px-6">
			{/* Hero */}
			<section className="pt-16 pb-12 md:pt-24 md:pb-20">
				<p className="font-mono text-xs uppercase tracking-widest text-accent mb-8">
					01 — About
				</p>
				<h1 className="text-[clamp(2.5rem,13vw,8rem)] font-bold tracking-tighter leading-[0.95]">
					Brad
					<br />
					Hendrickson
				</h1>
				<p className="mt-6 md:mt-8 font-mono text-xs uppercase tracking-widest text-mid">
					Full-Stack Developer
				</p>
			</section>

			{/* Statement */}
			<section className="border-t border-hairline py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8">
				<div className="md:col-span-8 md:col-start-5">
					<p className="text-2xl md:text-4xl font-bold tracking-tight leading-tight">
						I build software that bridges construction, finance, and
						operations — integrations, automation, and tools people
						actually use.
					</p>
					<p className="mt-8 text-base md:text-lg text-mid leading-relaxed max-w-2xl">
						I turn complex business problems into intuitive software:
						integrating systems, automating workflows, and creating
						user-centric tools with modern technology.
					</p>
				</div>
			</section>

			{/* Meta row */}
			<section className="border-t border-hairline grid grid-cols-1 md:grid-cols-3">
				{meta.map(({ label, value }, i) => (
					<div
						key={label}
						className={`py-6 md:py-8 md:pr-8 ${
							i > 0
								? "border-t md:border-t-0 md:border-l border-hairline md:pl-8"
								: ""
						}`}
					>
						<p className="font-mono text-xs uppercase tracking-widest text-mid mb-2">
							{label}
						</p>
						<p className="font-medium tracking-tight">{value}</p>
					</div>
				))}
			</section>

			{/* Contact */}
			<section className="border-t border-hairline py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
				<div className="md:col-span-4">
					<p className="font-mono text-xs uppercase tracking-widest text-mid">
						Contact
					</p>
				</div>
				<div className="md:col-span-8">
					<ul>
						{contacts.map(({ href, label, text }) => (
							<li
								key={label}
								className="border-b border-hairline last:border-b-0"
							>
								<a
									href={href}
									target="_blank"
									rel="noopener noreferrer"
									className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
									aria-label={label}
								>
									<span className="font-mono text-xs uppercase tracking-widest text-mid shrink-0">
										{label}
									</span>
									<span className="font-medium tracking-tight group-hover:text-accent transition-colors break-words sm:text-right">
										{text} <span aria-hidden="true">&#8599;</span>
									</span>
								</a>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* Skills */}
			<section className="border-t border-hairline py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
				<div className="md:col-span-4">
					<p className="font-mono text-xs uppercase tracking-widest text-mid">
						Skills
					</p>
				</div>
				<div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8">
					{skillGroups.map(({ label, items }) => (
						<div
							key={label}
							className="py-4 border-b border-hairline"
						>
							<p className="font-mono text-xs uppercase tracking-widest text-mid mb-3">
								{label}
							</p>
							<ul className="space-y-1">
								{items.map((item) => (
									<li
										key={item}
										className="font-medium tracking-tight"
									>
										{item}
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</section>

			{/* Availability */}
			<section className="border-t border-hairline py-12 md:py-16">
				<p className="text-xl md:text-3xl font-bold tracking-tight">
					Open to interesting problems —{" "}
					<a
						href="mailto:bradley.hendrickson6@gmail.com"
						className="block mt-2 sm:mt-0 sm:inline text-accent hover:underline underline-offset-4 break-words"
					>
						bradley.hendrickson6@gmail.com
					</a>
				</p>
			</section>
		</div>
	);
}
