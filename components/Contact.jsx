'use client';

import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
	return (
		<section id="contact" className="py-24 px-6 bg-black/20">
			<div className="max-w-4xl mx-auto text-center">
				<h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
					Let's Build Something Amazing
				</h2>
				<p className="text-xl text-gray-400 mb-12">
					I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
				</p>

				<div className="grid md:grid-cols-3 gap-8 mb-12">
					<a
						href="mailto:demontegant@gmail.com"
						className="flex flex-col items-center gap-3 p-6 bg-white/5 rounded-xl border border-white/10 hover:border-cyan-500/50 hover:scale-105 transition-all duration-300 group"
					>
						<div className="p-4 bg-cyan-500/10 rounded-full group-hover:bg-cyan-500/20 transition-colors">
							<Mail className="w-8 h-8 text-cyan-400" />
						</div>
						<span className="text-gray-300 break-all">demontegant@gmail.com</span>
					</a>

					<a
						href="tel:4095491166"
						className="flex flex-col items-center gap-3 p-6 bg-white/5 rounded-xl border border-white/10 hover:border-cyan-500/50 hover:scale-105 transition-all duration-300 group"
					>
						<div className="p-4 bg-cyan-500/10 rounded-full group-hover:bg-cyan-500/20 transition-colors">
							<Phone className="w-8 h-8 text-cyan-400" />
						</div>
						<span className="text-gray-300">(409) 549-1166</span>
					</a>

					<div className="flex flex-col items-center gap-3 p-6 bg-white/5 rounded-xl border border-white/10">
						<div className="p-4 bg-cyan-500/10 rounded-full">
							<MapPin className="w-8 h-8 text-cyan-400" />
						</div>
						<span className="text-gray-300">Orange, Texas</span>
					</div>
				</div>

				<a
					href="mailto:demontegant@gmail.com"
					className="inline-block px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold text-lg hover:scale-105 transition-transform duration-200 shadow-lg shadow-cyan-500/50"
				>
					Send Me a Message
				</a>

				{/* Optional: Add a contact form here later */}
				<div className="mt-12 text-gray-400">
					<p>Open to full-time opportunities, freelance projects, and collaborations</p>
				</div>
			</div>
		</section>
	);
}
