'use client';

import { Github, ExternalLink, Globe } from 'lucide-react';
import Image from 'next/image';

const projects = [
	{
		title: "Elite Wellness Spa",
		description: "A full-featured wellness spa website built with Next.js. Features online booking, service showcase, client testimonials, and brand partnerships. Provides a luxurious user experience with smooth animations and responsive design.",
		tech: ["Next.js", "React", "Tailwind CSS", "JavaScript", "Responsive Design"],
		category: "Client Project",
		impact: "Live Production",
		color: "from-pink-500 to-rose-500",
		demo: "https://elitewellnessotx.com/",
		screenshotUrl: "https://elitewellnessotx.com/",
		featured: true
	},
	{
		title: "ClassKeeper",
		description: "An educational platform designed to organize, track, and celebrate learning. Helps educators and students manage classroom activities and monitor progress effectively.",
		tech: ["JavaScript", "Web Development", "Education Tech", "UI/UX"],
		category: "Client Project",
		impact: "Live Production",
		color: "from-blue-500 to-cyan-500",
		demo: "https://www.classkeeper.org/",
		screenshotUrl: "https://www.classkeeper.org/",
		featured: true
	},
	{
		title: "Hotel Management System",
		description: "Custom Laravel/PHP system serving 500+ hotels across the U.S. Built RESTful APIs and integrated with cloud-based phone systems for the hospitality sector.",
		tech: ["Laravel", "PHP", "MySQL", "RESTful API", "JavaScript"],
		category: "Professional",
		impact: "500+ Hotels",
		color: "from-purple-500 to-indigo-500",
		github: null,
		demo: null
	},
	{
		title: "Telecommunications Integration",
		description: "Developed internal data pipelines and API integrations for Think Simplicity's cloud-based phone systems, enhancing hotel communication infrastructure.",
		tech: ["PHP", "JSON API", "Cloud Services", "Integration"],
		category: "Professional",
		impact: "Enterprise Scale",
		color: "from-violet-500 to-purple-500",
		github: null,
		demo: null
	},
	{
		title: "Custom Web Applications",
		description: "Built high-performance, scalable web applications for small businesses at Moe Media LLC. Enhanced UI/UX and application performance.",
		tech: ["JavaScript", "React", "Node.js", "CSS"],
		category: "Professional",
		impact: "Multiple Clients",
		color: "from-orange-500 to-amber-500",
		github: null,
		demo: null
	},
	{
		title: "Enterprise POS Support System",
		description: "Provided technical support for IBM retail systems. Maintained Nginx servers with 24/7 uptime, diagnosed issues using Linux CLI and Bash scripting.",
		tech: ["Linux", "Nginx", "Bash", "Networking", "System Admin"],
		category: "Professional",
		impact: "Enterprise Retail",
		color: "from-green-500 to-emerald-500",
		github: null,
		demo: null
	}
];

// Function to generate screenshot API URL (using a free service)
const getScreenshotUrl = (url) => {
	// Using screenshotone.com API (you can also use screenshotmachine.com or similar)
	// For a free option, just show a placeholder gradient
	return null; // We'll use a gradient placeholder instead
};

export default function Projects() {
	const featuredProjects = projects.filter(p => p.featured);
	const otherProjects = projects.filter(p => !p.featured);

	return (
		<section id="projects" className="py-24 px-6 relative">
			<div className="max-w-7xl mx-auto">
				<div className="text-center mb-16">
					<h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
						Featured Projects
					</h2>
					<p className="text-gray-400 text-lg">Building solutions that make a difference</p>
				</div>

				{/* Featured Projects - Large Cards */}
				<div className="mb-16">
					<h3 className="text-3xl font-bold text-cyan-400 mb-8 flex items-center gap-2">
						<Globe className="w-8 h-8" />
						Live Production Sites
					</h3>
					<div className="grid lg:grid-cols-2 gap-8">
						{featuredProjects.map((project, index) => (
							<div
								key={index}
								className="group bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-cyan-500/20"
							>
								{/* Project Preview */}
								<div className={`relative h-64 bg-gradient-to-br ${project.color} overflow-hidden`}>
									{/* Animated background pattern */}
									<div className="absolute inset-0 opacity-20">
										<div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
									</div>

									{/* Project initial/icon */}
									<div className="relative w-full h-full flex items-center justify-center">
										<div className="text-center">
											<div className="text-8xl font-bold text-white/90 mb-2">
												{project.title.charAt(0)}
											</div>
											<div className="text-white/80 text-sm font-semibold tracking-wider">
												{project.title.toUpperCase()}
											</div>
										</div>
									</div>

									{/* Live Badge */}
									<div className="absolute top-4 right-4">
										<span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full flex items-center gap-1 shadow-lg">
											<span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
											LIVE
										</span>
									</div>

									{/* Hover overlay with visit prompt */}
									<div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
										<div className="text-white text-center">
											<ExternalLink className="w-12 h-12 mx-auto mb-2" />
											<p className="text-lg font-semibold">Click to Visit Site</p>
										</div>
									</div>
								</div>

								{/* Project Details */}
								<div className="p-8">
									<div className="flex items-start justify-between mb-4">
										<div className={`px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r ${project.color} text-white`}>
											{project.category}
										</div>
										<div className="px-3 py-1 rounded-full text-sm bg-white/10 text-cyan-400">
											{project.impact}
										</div>
									</div>

									<h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
										{project.title}
									</h3>

									<p className="text-gray-400 mb-6 leading-relaxed">
										{project.description}
									</p>

									<div className="flex flex-wrap gap-2 mb-6">
										{project.tech.map((tech, i) => (
											<span
												key={i}
												className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors"
											>
												{tech}
											</span>
										))}
									</div>

									{/* Action Buttons */}
									<div className="flex gap-4">
										{project.demo && (
											<a
												href={project.demo}
												target="_blank"
												rel="noopener noreferrer"
												className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:scale-105 transition-transform shadow-lg shadow-cyan-500/30"
											>
												<ExternalLink className="w-5 h-5" />
												View Live Site
											</a>
										)}
										{project.github && (
											<a
												href={project.github}
												target="_blank"
												rel="noopener noreferrer"
												className="flex items-center justify-center gap-2 px-4 py-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors border border-white/20"
											>
												<Github className="w-5 h-5" />
												Code
											</a>
										)}
									</div>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Other Projects - Compact Grid */}
				<div>
					<h3 className="text-3xl font-bold text-purple-400 mb-8">Professional Experience</h3>
					<div className="grid md:grid-cols-2 gap-6">
						{otherProjects.map((project, index) => (
							<div
								key={index}
								className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02]"
							>
								<div className="flex items-start justify-between mb-3">
									<div className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${project.color} text-white`}>
										{project.category}
									</div>
									<div className="px-3 py-1 rounded-full text-xs bg-white/10 text-purple-400">
										{project.impact}
									</div>
								</div>

								<h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">
									{project.title}
								</h3>

								<p className="text-gray-400 text-sm mb-4 leading-relaxed">
									{project.description}
								</p>

								<div className="flex flex-wrap gap-2">
									{project.tech.map((tech, i) => (
										<span
											key={i}
											className="px-2 py-1 bg-white/10 rounded text-xs text-gray-400"
										>
											{tech}
										</span>
									))}
								</div>
							</div>
						))}
					</div>
				</div>

				<div className="mt-12 text-center">
					<a
						href="https://github.com/gant123"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 rounded-lg hover:bg-white/20 transition-all duration-200 border border-white/20"
					>
						<Github className="w-5 h-5" />
						View More on GitHub
						<ExternalLink className="w-4 h-4" />
					</a>
				</div>
			</div>
		</section>
	);
}
