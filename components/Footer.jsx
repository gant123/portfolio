'use client';

import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="py-8 px-6 border-t border-white/10">
			<div className="max-w-7xl mx-auto">
				<div className="flex flex-col md:flex-row justify-between items-center gap-4">
					{/* Copyright */}
					<div className="text-gray-400 text-center md:text-left">
						<p className="flex items-center gap-2 justify-center md:justify-start">
							© {currentYear} Robert Gant. Built with
							<Heart className="w-4 h-4 text-red-500 fill-current" />
							using React & Tailwind CSS
						</p>
					</div>

					{/* Social Links */}
					<div className="flex gap-6">
						<a
							href="https://github.com/gant123"
							target="_blank"
							rel="noopener noreferrer"
							className="text-gray-400 hover:text-cyan-400 transition-colors duration-200"
							aria-label="GitHub"
						>
							<Github className="w-5 h-5" />
						</a>
						<a
							href="mailto:demontegant@gmail.com"
							className="text-gray-400 hover:text-cyan-400 transition-colors duration-200"
							aria-label="Email"
						>
							<Mail className="w-5 h-5" />
						</a>
						{/* Add LinkedIn if you have one */}
						<a
							href="https://www.linkedin.com/in/robert-gant-258978105/"
							target="_blank"
							rel="noopener noreferrer"
							className="text-gray-400 hover:text-cyan-400 transition-colors duration-200"
							aria-label="LinkedIn"
						>
							<Linkedin className="w-5 h-5" />
						</a>
					</div>
				</div>

				{/* Optional: Back to top button */}
				<div className="mt-6 text-center">
					<a
						href="#home"
						className="text-sm text-gray-400 hover:text-cyan-400 transition-colors duration-200"
					>
						Back to Top ↑
					</a>
				</div>
			</div>
		</footer>
	);
}
