"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/context/language-context";
import { useSectionInView } from "@/lib/hook";

const skillGroups = [
	{
		id: "strategy",
		title: { th: "กลยุทธ์และการวางแผน", en: "Strategy & Planning" },
		accent: "#FDE68A",
		glow: "rgba(253, 230, 138, 0.22)",
		skills: [
			"Business Strategic Planning",
			"Requirement Analysis",
			"Balanced Scorecard",
			"Critical Problem",
		],
	},
	{
		id: "data",
		title: { th: "ข้อมูลขนาดใหญ่", en: "Big Data" },
		accent: "#38BDF8",
		glow: "rgba(56, 189, 248, 0.22)",
		skills: [
			"Power BI",
			"SQL",
			"Data Modeling",
			"Statistical Analysis",
			"Python (NumPy, Scikit-learn, Matplotlib)",
			"Weka",
		],
	},
	{
		id: "technical",
		title: { th: "ทักษะทางเทคนิค", en: "Technical Skills" },
		accent: "#818CF8",
		glow: "rgba(129, 140, 248, 0.22)",
		skills: [
			"SQL Server",
			"ClickHouse",
			"Data Pipeline",
			"Hadoop",
			"Apache Hive",
			"Docker",
			"CI/CD",
			"Next.js",
			"OpenCV",
		],
	},
] as const;

function FacebookIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			aria-hidden="true"
			className="h-5 w-5 fill-current"
		>
			<path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.49 0-1.956.931-1.956 1.887v2.266h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
		</svg>
	);
}

function GitHubIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			aria-hidden="true"
			className="h-5 w-5 fill-current"
		>
			<path d="M12 .7A11.5 11.5 0 0 0 8.36 23.1c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.29-5.27-5.73 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.16 1.19A10.9 10.9 0 0 1 12 6.23c.98 0 1.95.13 2.87.39 2.19-1.5 3.15-1.19 3.15-1.19.64 1.59.24 2.77.12 3.06.74.81 1.19 1.84 1.19 3.11 0 4.45-2.71 5.44-5.29 5.73.42.36.79 1.07.79 2.15v3.06c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
		</svg>
	);
}

function SkillCard({
	group,
	index,
}: {
	group: (typeof skillGroups)[number];
	index: number;
}) {
	const { language } = useLanguage();
	const reduceMotion = useReducedMotion();
	const cardRef = useRef<HTMLDivElement>(null);
	const [spotlight, setSpotlight] = useState({
		x: 50,
		y: 50,
		visible: false,
	});

	const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
		const rect = cardRef.current?.getBoundingClientRect();
		if (!rect) return;
		setSpotlight({
			x: event.clientX - rect.left,
			y: event.clientY - rect.top,
			visible: true,
		});
	};

	return (
		<motion.div
			ref={cardRef}
			onMouseMove={handleMouseMove}
			onMouseLeave={() =>
				setSpotlight((current) => ({ ...current, visible: false }))
			}
			initial={{ opacity: 0, y: reduceMotion ? 0 : 34, scale: reduceMotion ? 1 : 0.96 }}
			whileInView={{ opacity: 1, y: 0, scale: 1 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{
				type: "spring",
				stiffness: 190,
				damping: 22,
				delay: index * 0.13,
			}}
			className="group/card relative isolate overflow-hidden rounded-3xl border border-white/15 bg-white/[0.07] p-7 backdrop-blur-xl"
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 z-[-1] rounded-[inherit] transition-opacity duration-300"
				style={{
					opacity: spotlight.visible ? 1 : 0,
					background: `radial-gradient(240px circle at ${spotlight.x}px ${spotlight.y}px, ${group.glow}, transparent 68%)`,
				}}
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 z-[-2] rounded-[inherit]"
				style={{
					boxShadow: spotlight.visible
						? `inset 0 0 0 1px ${group.accent}55, 0 18px 50px ${group.glow}`
						: "none",
				}}
			/>

			<h3
				className="mb-6 font-serif text-2xl font-semibold"
				style={{ color: group.accent }}
			>
				{group.title[language]}
			</h3>

			<div className="flex flex-wrap gap-2.5">
				{group.skills.map((skill, skillIndex) => (
					<motion.span
						key={skill}
						initial={{
							opacity: 0,
							y: reduceMotion ? 0 : 14,
							scale: reduceMotion ? 1 : 0.94,
						}}
						whileInView={{ opacity: 1, y: 0, scale: 1 }}
						viewport={{ once: true, amount: 0.5 }}
						transition={{
							type: "spring",
							stiffness: 260,
							damping: 18,
							delay: index * 0.13 + skillIndex * 0.055,
						}}
						whileHover={reduceMotion ? undefined : { y: -4, scale: 1.025 }}
						className="group/pill relative overflow-hidden rounded-full border px-3 py-2 text-sm leading-5 text-white/90 transition-shadow duration-300"
						style={{
							borderColor: `${group.accent}55`,
							boxShadow: `0 0 0 ${group.glow}`,
						}}
					>
						<span
							aria-hidden="true"
							className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover/pill:translate-x-[300%]"
						/>
						<span className="relative">{skill}</span>
					</motion.span>
				))}
			</div>
		</motion.div>
	);
}

export default function Skills() {
	const { language } = useLanguage();
	const reduceMotion = useReducedMotion();
	const { ref: sectionRef } = useSectionInView("Skills", 0.25);
	const sectionElementRef = useRef<HTMLElement | null>(null);
	const { scrollYProgress } = useScroll({
		target: sectionElementRef,
		offset: ["start end", "end start"],
	});
	const backgroundY = useTransform(
		scrollYProgress,
		[0, 1],
		reduceMotion ? ["0%", "0%"] : ["-4%", "4%"]
	);

	return (
		<section
			ref={(element) => {
				sectionElementRef.current = element;
				sectionRef(element);
			}}
			id="skills"
			aria-label={
				language === "th"
					? "ทักษะและความเชี่ยวชาญ"
					: "Skills & Expertise"
			}
			className="relative isolate min-h-screen overflow-hidden px-6 pb-36 pt-32 text-white"
		>
			<motion.div
				style={{ y: backgroundY }}
				className="absolute -inset-[8%] z-[-4] scale-105"
			>
				<Image
					src="/assets/travel.jpeg"
					alt=""
					fill
					priority={false}
					sizes="100vw"
					className="object-cover blur-lg"
				/>
			</motion.div>

			<div className="pointer-events-none absolute inset-0 z-[-3] bg-gradient-to-b from-[#060B14]/75 via-[#0B172A]/65 to-[#050811]/90" />
			<div className="pointer-events-none absolute inset-x-0 top-0 z-[-2] h-44 bg-gradient-to-b from-white via-white/70 to-transparent blur-2xl dark:from-[#0B1120] dark:via-[#0B1120]/75 dark:to-transparent" />

			<motion.h2
				initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: 0.6 }}
				transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
				className="mb-12 text-center font-serif text-4xl text-[#fcfbe8] drop-shadow-[0_0_16px_rgba(252,251,232,0.28)] sm:text-5xl md:text-6xl"
			>
				{language === "th"
					? "ทักษะและความเชี่ยวชาญ"
					: "Skills & Expertise"}
			</motion.h2>

			<div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
				{skillGroups.map((group, index) => (
					<SkillCard key={group.id} group={group} index={index} />
				))}
			</div>

			<motion.footer
				initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: 0.4 }}
				transition={{ duration: 0.6, delay: 0.18 }}
				className="mx-auto mt-14 flex max-w-xl flex-col items-center text-center"
			>
				<div className="flex flex-wrap justify-center gap-3 rounded-3xl border border-white/15 bg-white/[0.07] p-3 backdrop-blur-xl">
					<motion.a
						href="https://www.facebook.com/nittcha.mongkolsaen.2025"
						target="_blank"
						rel="noopener noreferrer"
						whileHover={reduceMotion ? undefined : { y: -3, scale: 1.035 }}
						className="flex min-h-12 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-sm font-semibold text-white transition-shadow duration-300 hover:shadow-[0_0_24px_rgba(56,189,248,0.28)]"
					>
						<FacebookIcon />
						Facebook
					</motion.a>
					<motion.a
						href="https://github.com/Nittcha"
						target="_blank"
						rel="noopener noreferrer"
						whileHover={reduceMotion ? undefined : { y: -3, scale: 1.035 }}
						className="flex min-h-12 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-sm font-semibold text-white transition-shadow duration-300 hover:shadow-[0_0_24px_rgba(129,140,248,0.28)]"
					>
						<GitHubIcon />
						GitHub
					</motion.a>
				</div>
				<p className="mt-6 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
					{language === "th"
						? "พร้อมร่วมงานและแลกเปลี่ยนด้าน Data Analytics, BI และ AI"
						: "Open to Data Analytics, BI & AI opportunities"}
				</p>
			</motion.footer>
		</section>
	);
}
