
import React from "react";
import { motion } from "framer-motion";
import {
    ArrowDown,
    ArrowUpRight,
    FileDown
} from "lucide-react";
import { useTranslation } from "react-i18next";

import "./Home.css";
import heroImage from "../pages/photos/adam-bmw.jpg";

const Home = () => {
    const { t, i18n } = useTranslation();

    // Selected language
    const currentLanguage = (
        i18n.resolvedLanguage || i18n.language
    ).split("-")[0];

    // CV files by language
    const cvFiles = {
        uz: "/Adhamjon_Sodiqov_CV_UZ.pdf",
        en: "/Adhamjon_Sodiqov_CV_EN.pdf",
        fr: "/Adhamjon_Sodiqov_CV_FR.pdf",
        ru: "/Adhamjon_Sodiqov_CV_RU.pdf",
    };

    const cvHref = cvFiles[currentLanguage] || cvFiles.uz;

    return (
        <section className="home" id="home">

            {/* Background image */}
            <div className="home-background">
                <img src={heroImage} alt={t("home.imageAlt")} />
            </div>

            {/* Dark overlays */}
            <div className="home-overlay" />
            <div className="home-vignette" />

            {/* Top information */}
            <div className="home-top">
                <span className="home-top-label">
                    {t("home.portfolioLabel")}
                </span>

                <span className="home-top-year">2026</span>
            </div>

            {/* Main content */}
            <div className="home-content">

                <motion.div
                    className="home-eyebrow"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <span className="home-eyebrow-line" />
                    {t("home.greeting")}
                    <span className="home-eyebrow-line" />
                </motion.div>

                <motion.h1
                    className="home-title"
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.35 }}
                >
                    ADHAMJON
                    <span>SODIQOV.</span>
                </motion.h1>

                <motion.p
                    className="home-role"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.65 }}
                >
                    {t("home.role")}
                </motion.p>

                {/* Action buttons */}
                <motion.div
                    className="home-actions"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.8 }}
                >
                    <a
                        href="#portfolio"
                        className="home-cta"
                    >
                        <span>{t("home.portfolioButton")}</span>
                        <ArrowUpRight
                            size={17}
                            strokeWidth={1.8}
                        />
                    </a>

                    <a
                        href={cvHref}
                        download
                        className="home-cv-btn"
                    >
                        <FileDown
                            size={17}
                            strokeWidth={1.8}
                        />
                        <span>{t("home.downloadCV")}</span>
                    </a>
                </motion.div>
            </div>

            {/* Bottom information */}
            <div className="home-bottom">

                <span className="home-location">
                    {t("home.location")}
                </span>

                <a href="#about" className="home-scroll">
                    <span>{t("home.scrollText")}</span>
                    <ArrowDown
                        size={15}
                        strokeWidth={1.5}
                    />
                </a>

                <span className="home-index">01 / 05</span>
            </div>

        </section>
    );
};

export default Home;
