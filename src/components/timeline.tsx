export default function Timeline() {
	type TimelineSection = {
		date: string
		bullets: React.ReactNode[]
	}

	const sections: TimelineSection[] = [
		{
			date: "March 21, 2025",
			bullets: [
				<>Launched <span className="font-semibold">AI-powered code generation</span> in our IDE, allowing developers to generate boilerplate code with natural language prompts.</>,
				<>Introduced <span className="italic font-medium">contextual code suggestions</span> that understand project structure and coding patterns for more accurate completions.</>,
				<>Added <a href="#" className="underline">automated code refactoring</a> capabilities that suggest and apply improvements to existing codebases.</>,
			],
		},
		{
			date: "March 19, 2025",
			bullets: [
				<>Released <span className="font-semibold">AI-driven debugging assistant</span> that identifies potential issues and suggests fixes before runtime.</>,
				<>Implemented <span className="italic font-medium">smart documentation generation</span> that automatically creates comprehensive docs from code comments and structure.</>,
				<>Enhanced <a href="#" className="underline">code review automation</a> with AI-powered analysis of code quality and best practices.</>,
			],
		},
		{
			date: "March 17, 2025",
			bullets: [
				<>Announced <span className="font-semibold">AI pair programming</span> feature that provides real-time coding assistance and explanations.</>,
				<>Launched <span className="font-semibold">intelligent dependency management</span> that suggests optimal package versions and identifies potential conflicts.</>,
				<>Introduced <a href="#" className="underline">automated test generation</a> that creates comprehensive test suites based on code functionality.</>,
			],
		},
	]

	return (
		<div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
			<h1 className="text-center text-5xl font-extrabold tracking-tight md:text-6xl">Prayer Timeline</h1>
			<div className="relative mt-12 md:mt-16">
				{/* Vertical line */}
				<div className="absolute left-[14px] top-0 bottom-0 w-px bg-muted-foreground/20" aria-hidden />

				<ul className="space-y-14 md:space-y-16">
					{sections.map((section) => (
						<li key={section.date} className="relative pl-12 md:pl-14">
							{/* Node */}
							<div className="absolute left-[6px] top-1.5 h-6 w-6 rounded-full border-3 border-foreground bg-background" aria-hidden />

							<span className="inline-flex items-center rounded-sm border font-semibold bg-gray-100 text-gray-700 px-3 py-1 text-xs  md:text-sm ">
								{section.date}
							</span>

							<ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed md:text-base">
								{section.bullets.map((b, idx) => (
									<li key={idx}>{b}</li>
								))}
							</ul>
						</li>
					))}
				</ul>
			</div>
		</div>
	)
}


