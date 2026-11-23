
import React from "react";
import { motion } from "framer-motion";
import "./Intro.css";

export default function Intro() {
    return (
        <section className="intro" id="home">
            <div className="intro-bg" />

            <div className="intro-container">

                <motion.div
                    className="intro-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                >
                    <motion.span
                        className="intro-greeting"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        SALOM, MEN
                    </motion.span>

                    <motion.h1
                        className="intro-name"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.35 }}
                    >
                        Adhamjon
                        <br />
                        <span>Sodiqov.</span>
                    </motion.h1>

                    <motion.div
                        className="intro-role"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.55 }}
                    >
                        Frontend Developer
                    </motion.div>

                    <motion.p
                        className="intro-desc"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.7 }}
                    >
                        Zamonaviy va qulay web-saytlar yarataman.
                    </motion.p>
                </motion.div>

                <motion.div
                    className="intro-image-wrapper"
                    initial={{ opacity: 0, scale: 0.92, y: 25 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                        duration: 1,
                        delay: 0.4,
                        ease: "easeOut"
                    }}
                >
                    <div className="intro-image">
                        <img
                            src="/images/intro.jpg"
                            alt="Adhamjon Sodiqov"
                        />
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
