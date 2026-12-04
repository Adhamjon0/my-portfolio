
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
    Code2,
    Monitor,
    Smartphone,
    Layout,
    Globe,
    Search,
    MapPin,
    Languages,
    Plane,
    CalendarDays,
    Hotel,
    Compass,
    Car,
    Headphones,
    FileText,
} from "lucide-react";

import "./Services.css";

const serviceGroups = [
    {
        id: "it",
        icon: Code2,
        items: [
            { icon: Monitor, id: "website" },
            { icon: Layout, id: "landing" },
            { icon: Smartphone, id: "responsive" },
            { icon: Code2, id: "react" },
            { icon: Globe, id: "redesign" },
            { icon: Search, id: "support" },
        ],
    },
    {
        id: "tourism",
        icon: Compass,
        items: [
            { icon: MapPin, id: "guiding" },
            { icon: Plane, id: "tourOperator" },
            { icon: Languages, id: "translation" },
            { icon: CalendarDays, id: "planning" },
            { icon: Hotel, id: "accommodation" },
            { icon: Car, id: "transport" },
            { icon: FileText, id: "consultation" },
            { icon: Headphones, id: "assistance" },
        ],
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function Services() {
    const { t } = useTranslation();

    return (
        <section className="services" id="services">
            <div className="services-container">
                <motion.div
                    className="services-heading"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="services-eyebrow">
                        {t("services.eyebrow")}
                    </span>

                    <h2>
                        {t("services.titleStart")}{" "}
                        <span>{t("services.titleHighlight")}</span>
                    </h2>

                    <p>
                        {t("services.description")}
                    </p>
                </motion.div>

                <div className="services-groups">
                    {serviceGroups.map((group, index) => {
                        const GroupIcon = group.icon;

                        return (
                            <motion.div
                                className="services-group"
                                key={group.id}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.15,
                                }}
                            >
                                <div className="services-group-heading">
                                    <div className="services-group-icon">
                                        <GroupIcon size={23} />
                                    </div>

                                    <div>
                                        <span>
                                            {t(`services.groups.${group.id}.subtitle`)}
                                        </span>

                                        <h3>
                                            {t(`services.groups.${group.id}.title`)}
                                        </h3>
                                    </div>
                                </div>

                                <motion.div
                                    className="services-grid"
                                    variants={containerVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{
                                        once: true,
                                        amount: 0.08,
                                    }}
                                >
                                    {group.items.map((service, itemIndex) => {
                                        const ServiceIcon = service.icon;

                                        return (
                                            <motion.article
                                                className="service-card"
                                                key={service.id}
                                                variants={itemVariants}
                                            >
                                                <div className="service-card-top">
                                                    <ServiceIcon size={23} />
                                                    <span>
                                                        {String(
                                                            itemIndex + 1
                                                        ).padStart(2, "0")}
                                                    </span>
                                                </div>

                                                <h4>
                                                    {t(
                                                        `services.items.${service.id}.title`
                                                    )}
                                                </h4>

                                                <p>
                                                    {t(
                                                        `services.items.${service.id}.description`
                                                    )}
                                                </p>
                                            </motion.article>
                                        );
                                    })}
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
