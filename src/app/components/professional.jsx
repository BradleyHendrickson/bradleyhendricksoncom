function Bullets({ items }) {
	return (
		<ul className="mt-3 space-y-2">
			{items.map((item) => (
				<li key={item} className="flex gap-3 text-mid leading-relaxed">
					<span className="text-accent shrink-0" aria-hidden="true">
						&mdash;
					</span>
					<span>{item}</span>
				</li>
			))}
		</ul>
	);
}

export default function Professional() {
	return (
		<div className="mx-auto max-w-6xl px-6">
			<section className="pt-16 pb-12 md:pt-24 md:pb-20">
				<p className="section-label font-mono text-xs uppercase tracking-widest text-accent mb-8 animate-fade-up">
					03 — Professional
				</p>
				<h1 className="text-[clamp(2.5rem,13vw,8rem)] font-bold tracking-tighter leading-[0.95] animate-fade-up delay-1">
					Experience
				</h1>
				<p className="mt-6 md:mt-8 font-mono text-xs uppercase tracking-widest text-mid animate-fade-up delay-2">
					Construction software, integrations, automation
				</p>
			</section>

			{/* Silvertrek Systems */}
			<section className="border-t border-hairline py-10 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 transition-colors hover:bg-accent-soft/30 -mx-2 px-2">
				<div className="md:col-span-4">
					<p className="font-mono text-xs uppercase tracking-widest text-accent">
						May 2019 — Present
					</p>
					<p className="mt-3 text-xl font-bold tracking-tight">
						<a
							href="https://silvertreksystems.com"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-accent transition-colors"
						>
							Silvertrek Systems <span aria-hidden="true">&#8599;</span>
						</a>
					</p>
					<p className="mt-1 font-mono text-xs uppercase tracking-widest text-mid">
						Battle Ground, WA
					</p>
				</div>

				<div className="md:col-span-8">
					<h2 className="text-2xl md:text-3xl font-bold tracking-tighter">
						Solutions Architect
					</h2>
					<p className="mt-4 text-lg leading-relaxed">
						Lead developer on Kartaya, a SaaS platform running at 9+
						construction companies; built the integration layer
						connecting field operations to accounting.
					</p>

					<div className="mt-8 md:mt-10 space-y-8 md:space-y-10">
						<div>
							<p className="font-mono text-xs uppercase tracking-widest text-mid pb-2 border-b border-hairline">
								Kartaya Maintain — Equipment Maintenance SaaS
							</p>
							<Bullets
								items={[
									"Led development of the platform, deployed at 9+ construction companies.",
									"Ran sprint planning and shipped workflow enhancements for mechanics in the field.",
									"Integrated with Viewpoint Vista accounting via a custom GraphQL API, synchronizing equipment costs, payroll, and work order data.",
									"Built and managed GitLab CI/CD pipelines across test, staging, and production environments.",
								]}
							/>
						</div>

						<div>
							<p className="font-mono text-xs uppercase tracking-widest text-mid pb-2 border-b border-hairline">
								Kartaya Automate — Integration Platform
							</p>
							<Bullets
								items={[
									"Designed and built automation workflows with Node-RED and custom nodes against the Kartaya GraphQL endpoint.",
									"Integrated third-party platforms: Ramp (virtual credit cards), Assignar (ERP), and Pipedrive (CRM).",
								]}
							/>
						</div>

						<div>
							<p className="font-mono text-xs uppercase tracking-widest text-mid pb-2 border-b border-hairline">
								Viewpoint Vista Customizations
							</p>
							<Bullets
								items={[
									"Built advanced Viewpoint Vista customizations with T-SQL stored procedures, triggers, and functions.",
									"Optimized accounting workflows and kept data reliably synchronized between systems.",
								]}
							/>
						</div>
					</div>
				</div>
			</section>

			{/* HP Inc. capstone */}
			<section className="border-t border-hairline py-10 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 transition-colors hover:bg-accent-soft/30 -mx-2 px-2">
				<div className="md:col-span-4">
					<p className="font-mono text-xs uppercase tracking-widest text-accent">
						2019 — 2020
					</p>
					<p className="mt-3 text-xl font-bold tracking-tight">HP Inc.</p>
					<p className="mt-1 font-mono text-xs uppercase tracking-widest text-mid">
						Vancouver, WA
					</p>
				</div>

				<div className="md:col-span-8">
					<h2 className="text-2xl md:text-3xl font-bold tracking-tighter">
						Capstone Project
					</h2>
					<p className="mt-4 text-lg leading-relaxed">
						Built a 3MF file validator for HP&apos;s 3D printing
						pipeline — Go backend, Angular.js frontend, deployed on AWS.
					</p>
					<Bullets
						items={[
							"Led backend development, including data structure design for 3D model validation.",
						]}
					/>
				</div>
			</section>

			{/*
				Resume link — drop resume.pdf into /public and uncomment:

				<section className="border-t border-hairline py-12">
					<a
						href="/resume.pdf"
						target="_blank"
						rel="noopener noreferrer"
						className="text-xl md:text-2xl font-bold tracking-tight text-accent hover:underline underline-offset-4"
					>
						Resume (PDF) <span aria-hidden="true">&#8599;</span>
					</a>
				</section>
			*/}
		</div>
	);
}
