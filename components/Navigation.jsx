'use client';

import { useState, useEffect } from 'react';

export default function Navigation() {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 50);
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	const navItems = ['Home', 'Projects', 'Experience', 'Skills', 'Contact'];

	return (
		<nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-gray-900/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
			}`}>
			<div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
				<a href="#home" className="flex items-center gap-2 group">
					<img
						src="/logo.png"
						alt="Robert Gant Logo"
						className="w-10 h-10 transition-transform group-hover:scale-110"
					/>
					<span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent hidden sm:block">
						Robert Gant
					</span>
				</a>
				<div className="hidden md:flex gap-6">
					{navItems.map((item) => (
						<a
							key={item}
							href={`#${item.toLowerCase()}`}
							className="hover:text-cyan-400 transition-colors duration-200 font-medium"
						>
							{item}
						</a>
					))}
				</div>
				<div className="md:hidden">
					<button className="text-cyan-400">
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
						</svg>
					</button>
				</div>
			</div>
		</nav>
	);
}
