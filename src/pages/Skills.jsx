
import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
    Code2,
    Palette,
    Layers3,
    Compass,
    Languages,
    Dumbbell,
    ArrowUpRight,
} from "lucide-react";

import "./Skills.css";

const skillGroups = [
    {
        number: "01",
        id: "frontend",
        icon: Code2,
        skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive Design"],
    },
    {
        number: "02",
        id: "design",
        icon: Palette,
        skills: ["Figma", "UI / UX", "CSS Animations", "Framer Motion"],
    },
    {
        number: "03",
        id: "tools",
        icon: Layers3,
        skills: ["Vite", "SCSS", "Bootstrap", "Tailwind CSS", "REST API", "Git", "GitHub"],
    },
    {
        number: "04",
        id: "tourism",
        icon: Compass,
        skills: ["Turizm", "Gidlik", "Tarixiy meros", "Sayohatni rejalashtirish"],
    },
    {
        number: "05",
        id: "languages",
        icon: Languages,
        skills: ["O‘zbek tili", "Fransuz tili", "Ingliz tili", "Rus tili", "Tarjimonlik"],
    },
    {
        number: "06",
        id: "sports",
        icon: Dumbbell,
        skills: ["Futbol", "Kibersport", "Fitness", "Kuch mashqlari"],
    },
];

export default function Skills() {
    const { t } = useTranslation();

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
                        {t("skills.label")}
                    </span>

                    <h2 className="skills-title">
                        {t("skills.titleLine1")}
                        <br />
                        {t("skills.titleLine2")}<span>.</span>
                    </h2>

                    <div className="skills-heading-bottom">
                        <p>{t("skills.description")}</p>

                        <span>{t("skills.development")}</span>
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

                                <h3>{t(`skills.groups.${group.id}.title`)}</h3>

                                <p className="skill-description">
                                    {t(`skills.groups.${group.id}.description`)}
                                </p>

                                <div className="skill-tags">
                                    {group.skills.map((skill, skillIndex) => (
                                        <span key={skillIndex}>
                                            {t(`skills.groups.${group.id}.tags.${skillIndex}`)}
                                        </span>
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
                    <span>{t("skills.footer")}</span>
                    <span>{t("skills.count")}</span>
                </motion.div>

            </div>
        </section>
    );
}
