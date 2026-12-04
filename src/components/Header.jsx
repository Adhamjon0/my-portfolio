
import React, { useState, useEffect, useMemo } from "react";
import {
    FiMenu,
    FiX,
    FiChevronDown,
    FiArrowUpRight,
} from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import "./Header.css";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState("home");
    const [scrolled, setScrolled] = useState(false);

    const { i18n, t } = useTranslation();

    const navItems = useMemo(
        () => [
            { id: "home", label: "home" },
            { id: "about", label: "about" },
            { id: "services", label: "services" },
            { id: "portfolio", label: "portfolio" },
            { id: "skills", label: "skills" },
            { id: "contact", label: "contact" },
        ],
        []
    );

    const scrollToSection = (id) => {
        const section = document.getElementById(id);

        if (section) {
            const headerOffset = 85;

            const sectionPosition =
                section.getBoundingClientRect().top +
                window.scrollY -
                headerOffset;

            window.scrollTo({
                top: sectionPosition,
                behavior: "smooth",
            });

            setActive(id);
        }

        setMenuOpen(false);
    };

    // Active section
    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (ticking) return;

            ticking = true;

            window.requestAnimationFrame(() => {
                const scrollPosition = window.scrollY;
                const activationPoint = 110;

                setScrolled(scrollPosition > 30);

                let currentSection = "home";

                navItems.forEach((item) => {
                    const section = document.getElementById(item.id);

                    if (!section) return;

                    const sectionTop =
                        section.getBoundingClientRect().top +
                        window.scrollY;

                    if (
                        scrollPosition + activationPoint >= sectionTop
                    ) {
                        currentSection = item.id;
                    }
                });

                if (
                    window.innerHeight + scrollPosition >=
                    document.documentElement.scrollHeight - 5
                ) {
                    currentSection = navItems[navItems.length - 1].id;
                }

                setActive(currentSection);
                ticking = false;
            });
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        window.addEventListener("resize", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, [navItems]);

    // Escape key
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    // Body scroll lock
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    // Close menu on desktop resize
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 1050) {
                setMenuOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const changeLanguage = (event) => {
        i18n.changeLanguage(event.target.value);
    };

    return (
        <>
            <header
                className={`header ${scrolled ? "header-scrolled" : ""
                    } ${menuOpen ? "header-menu-open" : ""}`}
            >
                <div className="header-container">

                    <button
                        className="logo"
                        onClick={() => scrollToSection("home")}
                        aria-label={t("header.home")}
                    >
                        ADAM<span>.</span>
                    </button>

                    <nav className="nav">
                        <ul className="nav-list">
                            {navItems.map((item, index) => (
                                <li key={item.id}>
                                    <button
                                        onClick={() =>
                                            scrollToSection(item.id)
                                        }
                                        className={`nav-link ${active === item.id
                                                ? "active-link"
                                                : ""
                                            }`}
                                        aria-current={
                                            active === item.id
                                                ? "page"
                                                : undefined
                                        }
                                    >
                                        <span className="nav-number">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <span className="nav-label">
                                            {t(`header.${item.label}`)}
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>

                        <div className="lang-item">
                            <select
                                value={
                                    i18n.language?.split("-")[0] || "uz"
                                }
                                onChange={changeLanguage}
                                aria-label={t("header.selectLanguage")}
                            >
                                <option value="uz">UZ</option>
                                <option value="en">EN</option>
                                <option value="fr">FR</option>
                                <option value="ru">RU</option>
                            </select>

                            <FiChevronDown className="lang-arrow" />
                        </div>
                    </nav>

                    <button
                        className={`menu-icon ${menuOpen ? "menu-open" : ""
                            }`}
                        onClick={() =>
                            setMenuOpen((prev) => !prev)
                        }
                        aria-label={
                            menuOpen
                                ? t("header.closeMenu")
                                : t("header.openMenu")
                        }
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                    >
                        {menuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </header>

            <AnimatePresence>
                {menuOpen && (
                    <>
                        <motion.div
                            className="mobile-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={() => setMenuOpen(false)}
                        />

                        <motion.nav
                            id="mobile-navigation"
                            className="mobile-menu"
                            initial={{
                                opacity: 0,
                                y: -20,
                                scale: 0.97,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                                y: -15,
                                scale: 0.98,
                            }}
                            transition={{
                                duration: 0.35,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <div className="mobile-menu-top">
                                <div>
                                    <span className="mobile-menu-eyebrow">
                                        {t("header.navigation")}
                                    </span>

                                    <h2>
                                        {t("header.sections")}<span>.</span>
                                    </h2>
                                </div>

                                <span className="mobile-menu-count">
                                    {t("header.sectionCount")}
                                </span>
                            </div>

                            <ul className="mobile-nav-list">
                                {navItems.map((item, index) => (
                                    <motion.li
                                        key={item.id}
                                        initial={{
                                            opacity: 0,
                                            x: -15,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            x: 0,
                                        }}
                                        transition={{
                                            delay: 0.06 + index * 0.055,
                                            duration: 0.3,
                                        }}
                                    >
                                        <button
                                            className={`mobile-nav-link ${active === item.id
                                                    ? "mobile-active-link"
                                                    : ""
                                                }`}
                                            onClick={() =>
                                                scrollToSection(item.id)
                                            }
                                        >
                                            <span className="mobile-nav-number">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <span className="mobile-nav-label">
                                                {t(`header.${item.label}`)}
                                            </span>

                                            <FiArrowUpRight className="mobile-nav-arrow" />
                                        </button>
                                    </motion.li>
                                ))}
                            </ul>

                            <div className="mobile-menu-bottom">
                                <div className="mobile-language">
                                    <span>
                                        {t("header.interfaceLanguage")}
                                    </span>

                                    <div className="mobile-language-options">
                                        {["uz", "en", "fr", "ru"].map((lang) => (
                                            <button
                                                key={lang}
                                                className={
                                                    i18n.language?.split("-")[0] === lang
                                                        ? "selected-language"
                                                        : ""
                                                }
                                                onClick={() =>
                                                    i18n.changeLanguage(lang)
                                                }
                                            >
                                                {lang.toUpperCase()}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="mobile-menu-footer">
                                    <span>ADHAMJON SODIQOV</span>
                                    <span>
                                        PERSONAL PORTFOLIO · 2026
                                    </span>
                                </div>
                            </div>
                        </motion.nav>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
