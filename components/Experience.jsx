'use client';

import { GraduationCap } from 'lucide-react';

const experience = [
	{
		company: "Think Simplicity",
		role: "Software Developer",
		period: "Aug 2022 - Mar 2025",
		description: "Built Laravel hotel management systems for 500+ hotels. Developed RESTful APIs and collaborated with hotel owners on feature development.",
		color: "bg-blue-500",
		highlights: [
			"Built custom Laravel/PHP systems for 500+ hotels",
			"Developed RESTful JSON APIs",
			"Collaborated with stakeholders on new features"
		]
	},
	{
		company: "Moe Media LLC",
		role: "Software Developer",
		period: "Mar 2020 - Aug 2022",
		description: "Created high-performance web applications for small businesses. Managed full project lifecycle from scoping to delivery.",
		color: "bg-purple-500",
		highlights: [
			"Built scalable web applications",
			"Enhanced UI/UX and performance",
			"Managed client communication and delivery"
		]
	},
	{
		company: "IBM",
		role: "System Service Representative",
		period: "Jan 2019 - Mar 2020",
		description: "Provided enterprise technical support. Maintained Nginx servers and diagnosed issues using Linux CLI and Bash scripting.",
		color: "bg-green-500",
		highlights: [
			"Maintained Nginx servers with 24/7 uptime",
			"Diagnosed hardware/software issues",
			"Supported enterprise retail environments"
		]
	},
	{
		company: "The Home Depot",
		role: "Sales Associate",
		period: "Dec 2017 - Dec 2018",
		description: "Assisted customers and provided product recommendations and building project advice.",
		color: "bg-orange-500",
		highlights: [
			"Customer service excellence",
			"Product knowledge and consultation"
		]
	}
];

export default function Experience() {
	return (
		<section id="experience" className="py-24 px-6 bg-black/20">
			<div className="max-w-5xl mx-auto">
				<div className="text-center mb-16">
					<h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
						Experience
					</h2>
					<p className="text-gray-400 text-lg">6+ years of professional software development</p>
				</div>

				<div className="space-y-8">
					{experience.map((job, index) => (
						<div
							key={index}
							className="relative pl-8 pb-8 border-l-2 border-white/20 hover:border-cyan-500/50 transition-colors duration-300 last:pb-0"
						>
							<div className={`absolute -left-3 top-0 w-6 h-6 ${job.color} rounded-full border-4 border-gray-900`}></div>

							<div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:scale-[1.01]">
								<div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3 gap-2">
									<div>
										<h3 className="text-2xl font-bold text-cyan-400">{job.company}</h3>
										<p className="text-lg text-gray-300">{job.role}</p>
									</div>
									<span className="text-sm text-gray-400 bg-white/10 px-3 py-1 rounded-full w-fit">
										{job.period}
									</span>
								</div>
								<p className="text-gray-400 leading-relaxed mb-4">{job.description}</p>

								<ul className="space-y-2">
									{job.highlights.map((highlight, i) => (
										<li key={i} className="flex items-start gap-2 text-gray-400">
											<span className="text-cyan-400 mt-1">•</span>
											<span>{highlight}</span>
										</li>
									))}
								</ul>
							</div>
						</div>
					))}
				</div>

				<div className="mt-12 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-8 border border-white/10">
					<div className="flex items-center gap-4 mb-4">
						<GraduationCap className="w-8 h-8 text-cyan-400" />
						<div>
							<h3 className="text-2xl font-bold">Arizona State University</h3>
							<p className="text-gray-400">Bachelor's Degree in Computer Science</p>
						</div>
					</div>
					<p className="text-gray-400">
						<span className="text-cyan-400 font-semibold">Expected Graduation:</span> May 2026
					</p>
				</div>
			</div>
		</section>
	);
}
