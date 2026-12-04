
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

import "./About.css";
import portraitImage from "../pages/photos/its me.jpg";
import heroImage from "../pages/photos/adam-bmw.jpg";

export default function About() {
    const { t } = useTranslation();

    const principles = [
        {
            number: "01",
            title: t("about.principles.development.title"),
            description: t("about.principles.development.description"),
        },
        {
            number: "02",
            title: t("about.principles.communication.title"),
            description: t("about.principles.communication.description"),
        },
        {
            number: "03",
            title: t("about.principles.quality.title"),
            description: t("about.principles.quality.description"),
        },
    ];

    return (
        <section className="about" id="about">
            <div className="about-container">

                {/* SECTION HEADER */}
                <motion.div
                    className="about-heading"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <span className="about-label">
                        {t("about.label")}
                    </span>

                    <h2 className="about-title">
                        {t("about.title")}<span>.</span>
                    </h2>

                    <p className="about-intro">
                        {t("about.intro")}
                    </p>
                </motion.div>

                {/* TWO IMAGES */}
                <div className="about-gallery">

                    <motion.div
                        className="about-portrait"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <img
                            src={portraitImage}
                            alt={t("about.portraitAlt")}
                        />

                        <div className="about-photo-number">01 / 02</div>

                        <div className="about-photo-name">
                            ADHAMJON SODIQOV
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-secondary"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.15 }}
                        viewport={{ once: true }}
                    >
                        <img
                            src={heroImage}
                            alt={t("about.secondaryAlt")}
                        />

                        <div className="about-secondary-overlay" />

                        <div className="about-secondary-content">
                            <span>02 / 02</span>
                            <h3>{t("about.secondaryTitle")}</h3>
                            <p>{t("about.secondaryDescription")}</p>
                        </div>
                    </motion.div>

                </div>

                {/* ABOUT DESCRIPTION */}
                <motion.div
                    className="about-description"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <div className="about-description-heading">
                        <Sparkles size={19} strokeWidth={1.5} />
                        <span>{t("about.visionTitle")}</span>
                    </div>

                    <p>{t("about.paragraph1")}</p>
                    <p>{t("about.paragraph2")}</p>
                    <p>{t("about.paragraph3")}</p>
                </motion.div>

                {/* PRINCIPLES */}
                <div className="about-principles">
                    <div className="about-principles-heading">
                        <span>{t("about.principlesTitle")}</span>
                        <span>{t("about.principlesCount")}</span>
                    </div>

                    <div className="about-cards">
                        {principles.map((item, index) => (
                            <motion.div
                                className="about-card"
                                key={item.number}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.12,
                                }}
                                viewport={{ once: true }}
                            >
                                <span className="about-card-number">
                                    {item.number}
                                </span>

                                <h3>{item.title}</h3>
                                <p>{item.description}</p>

                                <ArrowUpRight
                                    className="about-card-arrow"
                                    size={20}
                                    strokeWidth={1.5}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
