
import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { useTranslation } from "react-i18next";

import "./Portfolio.css";
const projects = [
    {
        number: "01",
        name: "ADAM SHOP",
        link: "https://adam-shop-omega.vercel.app/",
        technologies: ["React", "JavaScript", "CSS"],
        type: "shop",
        translationKey: "adamShop",
    },
    {
        number: "02",
        name: "ADAM AVTO",
        link: "https://adam-luxury-cars.vercel.app/",
        technologies: ["React", "JavaScript", "CSS"],
        type: "cars",
        translationKey: "adamAvto",
    },
    {
        number: "03",
        name: "VELORA",
        link: "https://velora-plum-one.vercel.app/#gallery",
        technologies: ["React", "CSS", "Framer Motion"],
        type: "velora",
        translationKey: "velora",
    },
    {
        number: "04",
        name: "ADAM ESTATE",
        link: "https://adam-estate-khaki.vercel.app/",
        technologies: ["React", "JavaScript", "CSS"],
        type: "estate",
        translationKey: "adamEstate",
    },
    {
        number: "05",
        name: "WEATHER APP",
        link: "https://adam-weather-sand.vercel.app/",
        technologies: ["JavaScript", "API", "CSS"],
        type: "weather",
        translationKey: "weather",
    },

    {
        number: "06",
        name: "MUBOOK",
        link: "https://mubook.vercel.app/",
        technologies: ["React", "JavaScript", "CSS", "Vite"],
        type: "mubook",
        translationKey: "mubook",
    },
    {
        number: "07",
        name: "ADAM AI",
        link: "https://adamai-delta.vercel.app/",
        technologies: ["React", "JavaScript", "CSS", "UI/UX Design"],
        type: "adamAi",
        translationKey: "adamAi",
    },
    {
        number: "08",
        name: "MLIBRARY",
        link: "https://mublibrary.vercel.app/",
        technologies: ["React", "JavaScript", "CSS", "Vite"],
        type: "mlibrary",
        translationKey: "mlibrary",
    },

];

function ProjectPreview({ project, category }) {
    if (project.image) {
        return (
            <img
                className="project-image"
                src={project.image}
                alt={`${project.name} project`}
                loading="lazy"
            />
        );
    }

    return (
        <div className={`project-placeholder preview-${project.type}`}>
            <span className="preview-number">{project.number}</span>
            <span className="preview-name">{project.name}</span>
            <span className="preview-category">{category}</span>
            <span className="preview-decoration">✳</span>
        </div>
    );
}

export default function Portfolio() {
    const { t } = useTranslation();

    return (
        <section className="portfolio" id="portfolio">
            <div className="portfolio-container">

                {/* HEADER */}
                <motion.div
                    className="portfolio-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <span className="portfolio-label">
                        {t("portfolio.label")}
                    </span>

                    <h2 className="portfolio-title">
                        {t("portfolio.titleLine1")}
                        <br />
                        {t("portfolio.titleLine2")}<span>.</span>
                    </h2>

                    <div className="portfolio-header-bottom">
                        <p>{t("portfolio.intro")}</p>

                        <span className="portfolio-total">
                            {t("portfolio.projectCount", {
                                count: String(projects.length).padStart(2, "0"),
                            })}
                        </span>
                    </div>
                </motion.div>

                {/* PROJECTS */}
                <div className="portfolio-grid">
                    {projects.map((project, index) => {
                        const category = t(
                            `portfolio.projects.${project.translationKey}.category`
                        );

                        return (
                            <motion.a
                                key={project.number}
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="portfolio-card"
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.6,
                                    delay: (index % 2) * 0.12,
                                }}
                                viewport={{ once: true, amount: 0.12 }}
                                whileHover={{ y: -6 }}
                                whileTap={{ scale: 0.99 }}
                            >
                                <div className="portfolio-image">
                                    <ProjectPreview
                                        project={project}
                                        category={category}
                                    />

                                    <div className="portfolio-image-overlay" />

                                    <span className="project-number">
                                        {project.number}
                                    </span>

                                    <span className="project-open">
                                        <FiArrowUpRight />
                                    </span>
                                </div>

                                <div className="portfolio-card-content">
                                    <div className="portfolio-card-heading">
                                        <div>
                                            <span className="project-category">
                                                {category}
                                            </span>

                                            <h3>{project.name}</h3>
                                        </div>

                                        <FiArrowUpRight className="portfolio-card-arrow" />
                                    </div>

                                    <p className="project-description">
                                        {t(
                                            `portfolio.projects.${project.translationKey}.description`
                                        )}
                                    </p>

                                    <div className="project-technologies">
                                        {project.technologies.map((tech) => (
                                            <span key={tech}>{tech}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.a>
                        );
                    })}
                </div>

                {/* FOOTER */}
                <motion.div
                    className="portfolio-footer"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <span>{t("portfolio.footerLeft")}</span>
                    <span>{t("portfolio.footerRight")}</span>
                </motion.div>

            </div>
        </section>
    );
}
