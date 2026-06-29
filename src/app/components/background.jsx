export default function Background() {
	return (
		<div
			className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
			aria-hidden="true"
		>
			<div className="bg-grid absolute inset-0 opacity-40" />
			<div className="bg-grain absolute inset-0" />
			<div
				className="animate-drift absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full opacity-[0.07]"
				style={{
					background:
						"radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
				}}
			/>
			<div
				className="animate-drift absolute -bottom-48 -left-24 h-[22rem] w-[22rem] rounded-full opacity-[0.05]"
				style={{
					background:
						"radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
					animationDelay: "-9s",
				}}
			/>
		</div>
	);
}
