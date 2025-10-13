'use client';

import { Github, Mail, Phone, Sparkles } from 'lucide-react';

export default function Hero() {
	return (
		<section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-6">
			{/* Animated Background */}
			<div className="absolute inset-0 overflow-hidden">
				<div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
				<div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{ animationDelay: '700ms' }}></div>
			</div>

			<div className="max-w-5xl mx-auto text-center relative z-10">
				<div className="mb-6 flex items-center justify-center gap-2">
					<Sparkles className="w-6 h-6 text-cyan-400 animate-pulse" />
					<span className="text-cyan-400 font-semibold tracking-wide">Full-Stack Developer</span>
					<Sparkles className="w-6 h-6 text-cyan-400 animate-pulse" />
				</div>

				<h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-fade-in">
					Robert Gant
				</h1>

				<p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
					Software Developer with <span className="text-cyan-400 font-semibold">6+ years</span> building scalable applications, enterprise systems, and cloud-based solutions. Specialized in Laravel/PHP, React, and full-stack development.
				</p>

				<div className="flex flex-wrap gap-4 justify-center mb-12">
					<a
						href="#projects"
						className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:scale-105 transition-transform duration-200 shadow-lg shadow-cyan-500/50"
					>
						View Projects
					</a>
					<a
						href="#contact"
						className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-lg font-semibold hover:bg-white/20 transition-all duration-200 border border-white/20"
					>
						Get In Touch
					</a>
				</div>

				<div className="flex gap-6 justify-center text-gray-400">
					<a
						href="https://github.com/gant123"
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-cyan-400 transition-colors duration-200 hover:scale-110 transform"
						aria-label="GitHub"
					>
						<Github className="w-6 h-6" />
					</a>
					<a
						href="mailto:demontegant@gmail.com"
						className="hover:text-cyan-400 transition-colors duration-200 hover:scale-110 transform"
						aria-label="Email"
					>
						<Mail className="w-6 h-6" />
					</a>
					<a
						href="tel:4095491166"
						className="hover:text-cyan-400 transition-colors duration-200 hover:scale-110 transform"
						aria-label="Phone"
					>
						<Phone className="w-6 h-6" />
					</a>
				</div>
			</div>
		</section>
	);
}
