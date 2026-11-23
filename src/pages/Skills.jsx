
import React from "react";
import { motion } from "framer-motion";
import {
    Code2,
    Palette,
    Layers3,
    Database,
    Wrench,
    ArrowUpRight,
} from "lucide-react";

import "./Skills.css";

const skillGroups = [
    {
        number: "01",
        title: "Frontend dasturlash",
        description: "Veb-saytlar va foydalanuvchi interfeyslarini yaratish.",
        icon: Code2,
        skills: ["HTML5", "CSS3", "JavaScript", "React", "Responsive Design"],
    },
    {
        number: "02",
        title: "Dizayn va interfeys",
        description: "Zamonaviy va foydalanuvchiga qulay dizaynlar.",
        icon: Palette,
        skills: ["Figma", "UI / UX", "CSS Animations", "Framer Motion"],
    },
    {
        number: "03",
        title: "Kutubxonalar va vositalar",
        description: "Loyihalarni ishlab chiqishda foydalanadigan texnologiyalar.",
        icon: Layers3,
        skills: ["Vite", "Bootstrap", "Tailwind CSS", "SCSS"],
    },
    {
        number: "04",
        title: "Dasturlash va API",
        description: "Ma'lumotlar bilan ishlash va dasturlash asoslari.",
        icon: Database,
        skills: ["REST API", "Python", "C#", "JSON"],
    },
    {
        number: "05",
        title: "Ishlab chiqish vositalari",
        description: "Kod yozish, boshqarish va loyihalarni joylashtirish.",
        icon: Wrench,
        skills: ["Git", "GitHub", "VS Code", "Vercel"],
    },
];

export default function Skills() {
    return (
        <section className="skills" id="skills">
            <div className="skills-container">

                {/* HEADER */}
                <motion.div
                    className="skills-heading"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <span className="skills-label">
                        04 — MENING KO‘NIKMALARIM
                    </span>

                    <h2 className="skills-title">
                        Bilim va
                        <br />
                        texnologiyalar<span>.</span>
                    </h2>

                    <div className="skills-heading-bottom">
                        <p>
                            G‘oyalarni hayotga tatbiq etishda foydalanadigan
                            texnologiyalar va vositalar.
                        </p>

                        <span>DOIMIY RIVOJLANISH</span>
                    </div>
                </motion.div>

                {/* SKILL GROUPS */}
                <div className="skills-grid">
                    {skillGroups.map((group, index) => {
                        const Icon = group.icon;

                        return (
                            <motion.article
                                className="skill-card"
                                key={group.number}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.1,
                                }}
                                viewport={{ once: true, amount: 0.15 }}
                            >
                                <div className="skill-card-top">
                                    <span className="skill-number">
                                        {group.number}
                                    </span>

                                    <Icon
                                        className="skill-icon"
                                        size={24}
                                        strokeWidth={1.4}
                                    />
                                </div>

                                <h3>{group.title}</h3>

                                <p className="skill-description">
                                    {group.description}
                                </p>

                                <div className="skill-tags">
                                    {group.skills.map((skill) => (
                                        <span key={skill}>{skill}</span>
                                    ))}
                                </div>

                                <ArrowUpRight
                                    className="skill-arrow"
                                    size={20}
                                    strokeWidth={1.5}
                                />
                            </motion.article>
                        );
                    })}
                </div>

                {/* BOTTOM TEXT */}
                <motion.div
                    className="skills-bottom"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <span>O‘RGANISH — TO‘XTAMAYDIGAN JARAYON.</span>
                    <span>05 / 05</span>
                </motion.div>

            </div>
        </section>
    );
}
