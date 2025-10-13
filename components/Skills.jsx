'use client';

import { Code2, Zap, Database, Server, Palette, Wrench, Award, TrendingUp, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const skillCategories = [
	{
		name: "Backend Development",
		icon: <Server className="w-6 h-6" />,
		color: "from-blue-500 to-cyan-500",
		description: "Building robust, scalable server-side applications",
		skills: [
			{ name: "PHP & Laravel", level: 95, years: "5+", highlight: true },
			{ name: "Node.js", level: 85, years: "4+" },
			{ name: "RESTful APIs", level: 90, years: "5+", highlight: true },
			{ name: "ASP.NET & C#", level: 80, years: "3+" },
			{ name: "Python", level: 75, years: "3+" },
		]
	},
	{
		name: "Frontend Development",
		icon: <Palette className="w-6 h-6" />,
		color: "from-purple-500 to-pink-500",
		description: "Creating beautiful, responsive user experiences",
		skills: [
			{ name: "React & Next.js", level: 90, years: "4+", highlight: true },
			{ name: "JavaScript (ES6+)", level: 95, years: "6+", highlight: true },
			{ name: "HTML5 & CSS3", level: 90, years: "6+" },
			{ name: "Tailwind CSS", level: 85, years: "3+" },
			{ name: "UI/UX Design", level: 80, years: "4+" },
		]
	},
	{
		name: "Database & Data",
		icon: <Database className="w-6 h-6" />,
		color: "from-green-500 to-emerald-500",
		description: "Designing efficient data architectures",
		skills: [
			{ name: "MySQL", level: 90, years: "5+", highlight: true },
			{ name: "SQL & Query Optimization", level: 85, years: "5+" },
			{ name: "Database Design", level: 85, years: "5+" },
			{ name: "Data Pipelines", level: 80, years: "3+" },
		]
	},
	{
		name: "DevOps & Systems",
		icon: <Zap className="w-6 h-6" />,
		color: "from-orange-500 to-red-500",
		description: "Deploying and maintaining production systems",
		skills: [
			{ name: "Linux Administration", level: 85, years: "4+", highlight: true },
			{ name: "Nginx", level: 85, years: "4+" },
			{ name: "Bash Scripting", level: 80, years: "4+" },
			{ name: "Windows Server", level: 75, years: "3+" },
			{ name: "Network Troubleshooting", level: 85, years: "4+" },
		]
	},
	{
		name: "Development Tools",
		icon: <Wrench className="w-6 h-6" />,
		color: "from-cyan-500 to-blue-500",
		description: "Professional development workflow",
		skills: [
			{ name: "Git & Version Control", level: 90, years: "6+" },
			{ name: "API Integration", level: 90, years: "5+", highlight: true },
			{ name: "Debugging & Testing", level: 85, years: "6+" },
			{ name: "Code Review", level: 85, years: "5+" },
		]
	},
	{
		name: "Additional Languages",
		icon: <Code2 className="w-6 h-6" />,
		color: "from-violet-500 to-purple-500",
		description: "Versatile programming expertise",
		skills: [
			{ name: "C++", level: 75, years: "2+" },
			{ name: "Go", level: 70, years: "2+" },
			{ name: "Java", level: 75, years: "2+" },
			{ name: "C", level: 70, years: "2+" },
		]
	}
];

const achievements = [
	{
		icon: <Award className="w-8 h-8" />,
		title: "500+ Hotels",
		description: "Built systems serving hotels nationwide",
		color: "from-blue-500 to-cyan-500"
	},
	{
		icon: <TrendingUp className="w-8 h-8" />,
		title: "6+ Years",
		description: "Professional software development experience",
		color: "from-purple-500 to-pink-500"
	},
	{
		icon: <CheckCircle2 className="w-8 h-8" />,
		title: "Production Sites",
		description: "Multiple live client projects deployed",
		color: "from-green-500 to-emerald-500"
	},
	{
		icon: <Server className="w-8 h-8" />,
		title: "Full-Stack",
		description: "End-to-end application development",
		color: "from-orange-500 to-red-500"
	}
];

export default function Skills() {
	const [activeCategory, setActiveCategory] = useState(0);

	return (
		<section id="skills" className="py-24 px-6 relative overflow-hidden">
			{/* Background decoration */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				<div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl top-0 right-0"></div>
				<div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl bottom-0 left-0"></div>
			</div>

			<div className="max-w-7xl mx-auto relative z-10">
				{/* Header */}
				<div className="text-center mb-16">
					<h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
						Skills & Technologies
					</h2>
					<p className="text-gray-400 text-xl mb-8">
						6+ years building production-grade applications for enterprise and clients
					</p>

					{/* Key Stats */}
					<div className="flex flex-wrap justify-center gap-6 text-sm">
						<div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
							<div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
							<span className="text-gray-300">Available for opportunities</span>
						</div>
						<div className="px-4 py-2 bg-white/5 rounded-full border border-white/10 text-gray-300">
							🎓 Computer Science Student @ ASU
						</div>
						<div className="px-4 py-2 bg-white/5 rounded-full border border-white/10 text-gray-300">
							📍 Orange, Texas
						</div>
					</div>
				</div>

				{/* Achievement Cards */}
				<div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
					{achievements.map((achievement, index) => (
						<div
							key={index}
							className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20"
						>
							<div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-4 mx-auto`}>
								{achievement.icon}
							</div>
							<h3 className="text-2xl font-bold text-white text-center mb-2">
								{achievement.title}
							</h3>
							<p className="text-gray-400 text-sm text-center">
								{achievement.description}
							</p>
						</div>
					))}
				</div>

				{/* Main Skills Section */}
				<div className="mb-16">
					<h3 className="text-3xl font-bold text-cyan-400 mb-8 text-center">Technical Expertise</h3>

					<div className="grid lg:grid-cols-2 gap-8">
						{skillCategories.map((category, categoryIndex) => (
							<div
								key={categoryIndex}
								className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 group"
								onMouseEnter={() => setActiveCategory(categoryIndex)}
							>
								{/* Category Header */}
								<div className="flex items-center gap-4 mb-6">
									<div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
										{category.icon}
									</div>
									<div className="flex-1">
										<h4 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
											{category.name}
										</h4>
										<p className="text-gray-400 text-sm">{category.description}</p>
									</div>
								</div>

								{/* Skills List */}
								<div className="space-y-4">
									{category.skills.map((skill, skillIndex) => (
										<div key={skillIndex} className="group/skill">
											<div className="flex items-center justify-between mb-2">
												<div className="flex items-center gap-2">
													<span className={`text-gray-300 font-medium ${skill.highlight ? 'text-cyan-400 font-semibold' : ''}`}>
														{skill.name}
													</span>
													{skill.highlight && (
														<span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-400 text-xs rounded-full font-semibold">
															Expert
														</span>
													)}
												</div>
												<span className="text-sm text-gray-500">{skill.years} years</span>
											</div>

											{/* Skill Level Bar */}
											<div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
												<div
													className={`absolute inset-y-0 left-0 bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out`}
													style={{
														width: `${skill.level}%`,
														transitionDelay: `${skillIndex * 50}ms`
													}}
												>
													<div className="absolute inset-0 bg-white/20 animate-pulse"></div>
												</div>
											</div>
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				</div>

				{/* What I Can Build Section */}
				<div className="bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 rounded-2xl p-8 border border-white/10">
					<h3 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
						What I Can Build For You
					</h3>

					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
						{[
							{
								title: "Full-Stack Web Apps",
								description: "Complete applications from database to UI, built for scale and performance",
								icon: "🚀"
							},
							{
								title: "RESTful APIs",
								description: "Robust, well-documented APIs for integrations and mobile apps",
								icon: "🔌"
							},
							{
								title: "E-Commerce Platforms",
								description: "Custom shopping experiences with payment processing and inventory",
								icon: "🛒"
							},
							{
								title: "Business Websites",
								description: "Professional, responsive sites that convert visitors to customers",
								icon: "💼"
							},
							{
								title: "Management Systems",
								description: "CRM, PMS, and custom business automation tools",
								icon: "📊"
							},
							{
								title: "System Integrations",
								description: "Connect your tools and automate workflows between platforms",
								icon: "🔗"
							}
						].map((capability, index) => (
							<div
								key={index}
								className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-cyan-500/50 hover:scale-105 transition-all duration-300"
							>
								<div className="text-4xl mb-3">{capability.icon}</div>
								<h4 className="text-xl font-bold text-white mb-2">{capability.title}</h4>
								<p className="text-gray-400 text-sm leading-relaxed">{capability.description}</p>
							</div>
						))}
					</div>
				</div>

				{/* Current Focus */}
				<div className="mt-12 text-center">
					<h3 className="text-2xl font-bold text-white mb-6 flex items-center justify-center gap-2">
						<TrendingUp className="w-6 h-6 text-cyan-400" />
						Currently Exploring
					</h3>
					<div className="flex flex-wrap gap-3 justify-center">
						{[
							"Cloud Technologies ☁️",
							"AI/ML Frameworks 🤖",
							"Performance Optimization ⚡",
							"DevOps Practices 🔧",
							"Microservices Architecture 🏗️",
							"WebSockets & Real-time Apps 📡"
						].map((interest, i) => (
							<span
								key={i}
								className="px-5 py-3 bg-white/10 rounded-lg text-gray-300 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 transition-all duration-300 hover:scale-105 border border-white/10 hover:border-cyan-500/50 font-medium"
							>
								{interest}
							</span>
						))}
					</div>
				</div>

				{/* Call to Action */}
				<div className="mt-16 text-center bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl p-8 border border-cyan-500/20">
					<h3 className="text-2xl font-bold text-white mb-4">
						Ready to work together?
					</h3>
					<p className="text-gray-400 mb-6 max-w-2xl mx-auto">
						I'm available for full-time positions, contract work, and interesting freelance projects.
						Let's build something amazing together!
					</p>
					<a
						href="#contact"
						className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold text-lg hover:scale-105 transition-transform duration-200 shadow-lg shadow-cyan-500/50"
					>
						Let's Talk
					</a>
				</div>
			</div>
		</section>
	);
}
