
import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

import "./Portfolio.css";
import velora from "../pages/photos/velor.png";

const projects = [
    {
        number: "01",
        name: "ADAM SHOP",
        category: "ELEKTRON TIJORAT",
        description:
            "Mahsulotlarni ko‘rish, tanlash va xarid qilish uchun yaratilgan zamonaviy onlayn do‘kon.",
        technologies: ["React", "JavaScript", "CSS"],
        link: "https://adam-shop-omega.vercel.app/",
        type: "shop",
    },
    {
        number: "02",
        name: "ADAM AVTO",
        category: "AVTOMOBIL PLATFORMASI",
        description:
            "Hashamatli avtomobillarni zamonaviy uslubda namoyish etuvchi veb-platforma.",
        technologies: ["React", "JavaScript", "CSS"],
        link: "https://adam-luxury-cars.vercel.app/",
        type: "cars",
    },
    {
        number: "03",
        name: "VELORA",
        category: "RESTORAN VEB-SAYTI",
        description:
            "Restoran atmosferasi, menyu va xizmatlarini taqdim etuvchi nafis veb-sayt.",
        technologies: ["React", "CSS", "Framer Motion"],
        link: "https://velora-plum-one.vercel.app/#gallery",
        image: velora,
        type: "velora",
    },
    {
        number: "04",
        name: "LOGIN SYSTEM",
        category: "AVTORIZATSIYA",
        description:
            "Foydalanuvchilar tizimga kirishi va ro‘yxatdan o‘tishi uchun yaratilgan interfeys.",
        technologies: ["React", "JavaScript", "CSS"],
        link: "https://login-system-five-drab.vercel.app/login",
        type: "login",
    },
    {
        number: "05",
        name: "ADAM ESTATE",
        category: "KO‘CHMAS MULK",
        description:
            "Ko‘chmas mulk obyektlarini namoyish etish uchun ishlab chiqilgan veb-platforma.",
        technologies: ["React", "JavaScript", "CSS"],
        link: "https://adam-estate-khaki.vercel.app/",
        type: "estate",
    },
    {
        number: "06",
        name: "WEATHER APP",
        category: "OB-HAVO ILOVASI",
        description:
            "Ob-havo ma’lumotlarini ko‘rish uchun yaratilgan sodda va qulay ilova.",
        technologies: ["JavaScript", "API", "CSS"],
        link: "https://adam-weather-sand.vercel.app/",
        type: "weather",
    },
];

function ProjectPreview({ project }) {
    if (project.image) {
        return (
            <img
                className="project-image"
                src={project.image}
                alt={`${project.name} loyihasi`}
                loading="lazy"
            />
        );
    }

    return (
        <div className={`project-placeholder preview-${project.type}`}>
            <span className="preview-number">{project.number}</span>
            <span className="preview-name">{project.name}</span>
            <span className="preview-category">{project.category}</span>
            <span className="preview-decoration">✳</span>
        </div>
    );
}

export default function Portfolio() {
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
                        03 — MENING ISHLARIM
                    </span>

                    <h2 className="portfolio-title">
                        Tanlangan
                        <br />
                        loyihalarim<span>.</span>
                    </h2>

                    <div className="portfolio-header-bottom">
                        <p>
                            G‘oyalar, izlanishlar va kod orqali yaratilgan
                            raqamli loyihalarim bilan tanishing.
                        </p>

                        <span className="portfolio-total">
                            {String(projects.length).padStart(2, "0")} TA LOYIHA
                        </span>
                    </div>
                </motion.div>

                {/* PROJECTS */}
                <div className="portfolio-grid">
                    {projects.map((project, index) => (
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
                                <ProjectPreview project={project} />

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
                                            {project.category}
                                        </span>

                                        <h3>{project.name}</h3>
                                    </div>

                                    <FiArrowUpRight className="portfolio-card-arrow" />
                                </div>

                                <p className="project-description">
                                    {project.description}
                                </p>

                                <div className="project-technologies">
                                    {project.technologies.map((tech) => (
                                        <span key={tech}>{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </div>

                {/* FOOTER */}
                <motion.div
                    className="portfolio-footer"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <span>HAR BIR LOYIHA — YANGI TAJRIBA.</span>
                    <span>DAVOMI BOR...</span>
                </motion.div>

            </div>
        </section>
    );
}
