
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import {
    Camera,
    Send,
    MessageCircle,
    Code2,
    Users,
    Mail,
    BriefcaseBusiness,
    ArrowUpRight,
    MapPin,
    Globe,
    Sparkles,
} from "lucide-react";

import "./Contact.css";
import avatar from "../pages/photos/avatar.jpg";

// SOCIAL MEDIA LINKS
const socials = [
    {
        name: "Instagram",
        href: "https://instagram.com/the.adamverse",
        icon: Camera,
    },
    {
        name: "Telegram",
        href: "https://t.me/the_adhamjon",
        icon: Send,
    },
    {
        name: "WhatsApp",
        href: "https://wa.me/998917077291",
        icon: MessageCircle,
    },
    {
        name: "GitHub",
        href: "https://github.com/Adhamjon0",
        icon: Code2,
    },
    {
        name: "Facebook",
        href: "https://www.facebook.com/adhamjon.sodiqov.2025/",
        icon: Users,
    },
    {
        name: "Email",
        href: "https://mail.google.com/mail/?view=cm&fs=1&to=adhamjonsodiqov03@gmail.com",
        icon: Mail,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/adhamjon-sodiqov-547371299/",
        icon: BriefcaseBusiness,
    },
];

const Contact = () => {
    const { t } = useTranslation();

    return (
        <section className="contact-section" id="contact">
            <div className="contact-container">

                {/* HEADING */}
                <motion.div
                    className="contact-heading"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="contact-subtitle">
                        <Sparkles size={16} />
                        {t("contact.subtitle")}
                    </span>

                    <h2>
                        {t("contact.titleStart")}{" "}
                        <span>{t("contact.titleHighlight")}</span>
                    </h2>

                    <p>{t("contact.description")}</p>
                </motion.div>

                {/* MAIN CARD */}
                <motion.div
                    className="contact-content"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="contact-profile">

                        {/* PROFILE IMAGE */}
                        <div className="contact-avatar">
                            <img
                                src={avatar}
                                alt={t("contact.avatarAlt")}
                            />
                        </div>

                        {/* PROFILE INFORMATION */}
                        <div className="contact-profile-info">

                            <span className="contact-availability">
                                <span className="availability-dot"></span>
                                {t("contact.availability")}
                            </span>

                            <h3>Adhamjon Sodiqov</h3>

                            <p>{t("contact.profession")}</p>

                            <div className="contact-details">

                                <div>
                                    <MapPin size={17} />
                                    <span>{t("contact.location")}</span>
                                </div>

                                <div>
                                    <Globe size={17} />
                                    <span>{t("contact.remote")}</span>
                                </div>

                            </div>
                        </div>

                        {/* SOCIAL LINKS */}
                        <div className="contact-social-list">
                            {socials.map((social, index) => {
                                const Icon = social.icon;

                                return (
                                    <motion.a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        title={social.name}
                                        initial={{ opacity: 0, y: 15 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.4,
                                            delay: index * 0.08,
                                        }}
                                        whileHover={{
                                            y: -5,
                                            scale: 1.08,
                                        }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <Icon
                                            size={21}
                                            strokeWidth={1.8}
                                        />
                                    </motion.a>
                                );
                            })}
                        </div>

                    </div>
                </motion.div>

                {/* BOTTOM */}
                <motion.div
                    className="contact-bottom"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <p>{t("contact.bottomText")}</p>

                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=adhamjonsodiqov03@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {t("contact.button")}
                        <ArrowUpRight size={17} />
                    </a>
                </motion.div>

            </div>
        </section>
    );
};

export default Contact;
