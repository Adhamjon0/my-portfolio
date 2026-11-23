
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

import "./About.css";
import portraitImage from "../pages/photos/its me.jpg";
import heroImage from "../pages/photos/adam-bmw.jpg";

const principles = [
    {
        number: "01",
        title: "Doimiy rivojlanish",
        description:
            "Har kuni yangi bilimlarni o‘rganish va o‘z ustimda ishlashga intilaman.",
    },
    {
        number: "02",
        title: "Ijodiy yondashuv",
        description:
            "Har bir loyihaga o‘ziga xos g‘oya va kreativ yechim bilan yondashaman.",
    },
    {
        number: "03",
        title: "Aniqlik va sifat",
        description:
            "Men uchun chiroyli dizayn bilan birga sifatli va qulay ishlash ham muhim.",
    },
];

export default function About() {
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
                        02 — MEN HAQIMDA
                    </span>

                    <h2 className="about-title">
                        Men haqimda<span>.</span>
                    </h2>

                    <p className="about-intro">
                        G‘oyalarni zamonaviy raqamli tajribaga aylantirishni
                        yoqtiradigan yosh dasturchiman.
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
                            alt="Adhamjon Sodiqov portreti"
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
                            alt="Adhamjon — shaxsiy portfolio"
                        />

                        <div className="about-secondary-overlay" />

                        <div className="about-secondary-content">
                            <span>02 / 02</span>
                            <h3>Orzular katta.</h3>
                            <p>Harakat esa bugundan boshlanadi.</p>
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
                        <span>MENING QARASHLARIM</span>
                    </div>

                    <p>
                        Men Adhamjon Sodiqov — zamonaviy veb-texnologiyalar,
                        dasturlash va yangi g‘oyalar bilan ishlashga qiziqaman.
                        Asosiy yo‘nalishim — Frontend dasturlash. Men nafaqat
                        ishlaydigan, balki foydalanuvchiga qulay va estetik
                        ko‘rinishga ega loyihalar yaratishga intilaman.
                    </p>

                    <p>
                        Maqsadim — bilim va tajribamni doimiy oshirib,
                        xalqaro darajadagi loyihalarda ishtirok etish hamda
                        kelajakda o‘z IT kompaniyamni tashkil etish.
                    </p>
                </motion.div>

                {/* PRINCIPLES */}
                <div className="about-principles">
                    <div className="about-principles-heading">
                        <span>MEN UCHUN MUHIM</span>
                        <span>03 TA TAMOYIL</span>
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
