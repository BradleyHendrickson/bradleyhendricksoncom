const items = [
	"Full-Stack Developer",
	"React",
	"Next.js",
	"TypeScript",
	"GraphQL",
	"Integrations",
	"Automation",
	"Construction Tech",
	"Battle Ground, WA",
];

export default function Ticker() {
	const doubled = [...items, ...items];

	return (
		<div
			className="border-y border-hairline overflow-hidden py-3 bg-paper/80 backdrop-blur-sm"
			aria-hidden="true"
		>
			<div className="ticker-track">
				{doubled.map((item, i) => (
					<span
						key={`${item}-${i}`}
						className="ticker-item font-mono text-xs uppercase tracking-widest text-mid whitespace-nowrap"
					>
						{item}
						<span className="text-accent mx-4" aria-hidden="true">
							&bull;
						</span>
					</span>
				))}
			</div>
		</div>
	);
}
