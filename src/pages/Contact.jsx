
import React, { useState } from "react";
import { motion } from "framer-motion";

import {
    MessageCircle,
    Send,
    Code2,
    Mail,
    MapPin,
    Phone,
    ArrowUpRight,
    MoveUpRight,
    Camera,
    Users,
} from "lucide-react";

import "./Contact.css";
import avatar from "../pages/photos/avatar.jpg";

const socials = [
    {
        name: "Instagram",
        icon: Camera,
        link: "https://instagram.com/adam.dev18",
    },
    {
        name: "WhatsApp",
        icon: MessageCircle,
        link: "https://wa.me/998917077291",
    },
    {
        name: "Telegram",
        icon: Send,
        link: "https://t.me/the_adhamjon",
    },
    {
        name: "GitHub",
        icon: Code2,
        link: "https://github.com/Adhamjon0",
    },
    {
        name: "Facebook",
        icon: Users,
        link: "https://www.facebook.com/adhamjon.sodiqov.2025/",
    },
];

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        number: "",
        message: "",
    });

    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (field, value) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [field]: "",
        }));

        setStatus("");
    };

    const validateForm = () => {
        const newErrors = {};

        if (!form.name.trim()) {
            newErrors.name = "Ismingizni kiriting.";
        }

        if (!form.email.trim()) {
            newErrors.email = "Email manzilingizni kiriting.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
        ) {
            newErrors.email = "Email manzili noto‘g‘ri.";
        }

        if (!form.number.trim()) {
            newErrors.number = "Telefon raqamingizni kiriting.";
        }

        if (!form.message.trim()) {
            newErrors.message = "Xabaringizni yozing.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            setStatus("error");
            return;
        }

        setLoading(true);
        setStatus("");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            if (!response.ok) {
                throw new Error("Xabar yuborilmadi.");
            }

            setStatus("success");

            setForm({
                name: "",
                email: "",
                number: "",
                message: "",
            });
        } catch (error) {
            console.error("Contact form error:", error);
            setStatus("error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="contact" id="contact">
            <div className="contact-container">

                <motion.div
                    className="contact-heading"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <span className="contact-label">
                        06 — BOG‘LANISH
                    </span>

                    <h2 className="contact-title">
                        Keling,
                        <br />
                        bog‘lanamiz<span>.</span>
                    </h2>

                    <div className="contact-heading-bottom">
                        <p>
                            Yangi loyiha, hamkorlik yoki shunchaki suhbat
                            uchun men bilan bog‘lanishingiz mumkin.
                        </p>

                        <span>ALOQAGA OCHIQMAN</span>
                    </div>
                </motion.div>

                <div className="contact-content">

                    {/* PROFILE */}

                    <motion.div
                        className="contact-card"
                        initial={{ opacity: 0, x: -35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <div className="contact-profile">
                            <div className="contact-avatar">
                                <img src={avatar} alt="Adhamjon Sodiqov" />
                            </div>

                            <span className="contact-profile-label">
                                FRONTEND DEVELOPER
                            </span>

                            <h3>Adhamjon Sodiqov</h3>

                            <p>
                                Raqamli g‘oyalarni zamonaviy
                                veb-loyihalarga aylantiraman.
                            </p>
                        </div>

                        <div className="contact-divider" />

                        <div className="contact-info">
                            <a href="mailto:adhamjonsodiqov03@gmail.com">
                                <Mail />
                                <span>adhamjonsodiqov03@gmail.com</span>
                                <ArrowUpRight className="contact-info-arrow" />
                            </a>

                            <a href="tel:+998917077291">
                                <Phone />
                                <span>+998 91 707 72 91</span>
                                <ArrowUpRight className="contact-info-arrow" />
                            </a>

                            <div>
                                <MapPin />
                                <span>Samarqand, O‘zbekiston</span>
                            </div>
                        </div>

                        <div className="contact-divider" />

                        <div className="contact-social-area">
                            <span className="contact-social-title">
                                IJTIMOIY TARMOQLAR
                            </span>

                            <div className="contact-socials">
                                {socials.map((social) => {
                                    const Icon = social.icon;

                                    return (
                                        <a
                                            key={social.name}
                                            href={social.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.name}
                                            title={social.name}
                                        >
                                            <Icon />
                                            <ArrowUpRight className="social-arrow" />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>

                    {/* FORM */}

                    <motion.div
                        className="contact-form"
                        initial={{ opacity: 0, x: 35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <div className="contact-form-heading">
                            <span>01 / XABAR YUBORISH</span>
                            <h3>Fikringizni yozing.</h3>
                            <p>
                                Quyidagi formani to‘ldiring. Siz bilan
                                imkon qadar tezroq bog‘lanaman.
                            </p>
                        </div>

                        {status === "error" && (
                            <div className="contact-status error">
                                Xabar yuborilmadi. Iltimos, qayta urinib ko‘ring.
                            </div>
                        )}

                        {status === "success" && (
                            <div className="contact-status success">
                                Xabaringiz muvaffaqiyatli yuborildi. Rahmat!
                            </div>
                        )}

                        <form onSubmit={handleSubmit} noValidate>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="contact-name">Ismingiz</label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        placeholder="Ismingizni kiriting"
                                        value={form.name}
                                        onChange={(e) =>
                                            handleChange("name", e.target.value)
                                        }
                                        className={errors.name ? "input-error" : ""}
                                    />
                                    {errors.name && <small>{errors.name}</small>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="contact-email">Email manzil</label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        placeholder="example@gmail.com"
                                        value={form.email}
                                        onChange={(e) =>
                                            handleChange("email", e.target.value)
                                        }
                                        className={errors.email ? "input-error" : ""}
                                    />
                                    {errors.email && <small>{errors.email}</small>}
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-phone">Telefon raqam</label>
                                <input
                                    id="contact-phone"
                                    type="tel"
                                    placeholder="+998 90 123 45 67"
                                    value={form.number}
                                    onChange={(e) =>
                                        handleChange("number", e.target.value)
                                    }
                                    className={errors.number ? "input-error" : ""}
                                />
                                {errors.number && <small>{errors.number}</small>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-message">Xabaringiz</label>
                                <textarea
                                    id="contact-message"
                                    rows="5"
                                    placeholder="Loyihangiz yoki taklifingiz haqida yozing..."
                                    value={form.message}
                                    onChange={(e) =>
                                        handleChange("message", e.target.value)
                                    }
                                    className={errors.message ? "input-error" : ""}
                                />
                                {errors.message && <small>{errors.message}</small>}
                            </div>

                            <button
                                type="submit"
                                className="contact-submit"
                                disabled={loading}
                            >
                                <span>
                                    {loading ? "Yuborilmoqda..." : "Xabarni yuborish"}
                                </span>
                                <MoveUpRight />
                            </button>
                        </form>
                    </motion.div>
                </div>

                <motion.div
                    className="contact-bottom"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <span>HAMKORLIK UCHUN DOIMO OCHIQMAN.</span>
                    <span>ADHAMJON SODIQOV © 2026</span>
                </motion.div>

            </div>
        </section>
    );
}
