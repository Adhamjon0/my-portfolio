import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import "./Home.css";
import heroImage from "../pages/photos/adam-bmw.jpg";

const Home = () => {
    return (
        <section className="home" id="home">
            {/* Fullscreen background image */}
            <div className="home-background">
                <img src={heroImage} alt="Fon rasmi" />
            </div>

            {/* Dark overlays */}
            <div className="home-overlay" />
            <div className="home-vignette" />

            {/* Small top information */}
            <div className="home-top">
                <span className="home-top-label">SHAXSIY PORTFOLIO</span>
                <span className="home-top-year">2026</span>
            </div>

            {/* Center content */}
            <div className="home-content">
                <motion.div
                    className="home-eyebrow"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <span className="home-eyebrow-line" />
                    SALOM, MEN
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
                    FRONTEND DASTURCHI
                </motion.p>

                <motion.a
                    href="#portfolio"
                    className="home-cta"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.8 }}
                >
                    <span>Loyihalarimni ko‘rish</span>
                    <ArrowUpRight size={17} strokeWidth={1.8} />
                </motion.a>
            </div>

            {/* Bottom information */}
            <div className="home-bottom">
                <span className="home-location">O‘ZBEKISTON</span>

                <a href="#about" className="home-scroll">
                    <span>PASTGA SURING</span>
                    <ArrowDown size={15} strokeWidth={1.5} />
                </a>

                <span className="home-index">01 / 05</span>
            </div>
        </section>
    );
};

export default Home;