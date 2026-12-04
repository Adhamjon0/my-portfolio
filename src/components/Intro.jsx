
import { motion } from "framer-motion";
import adamImage from "../pages/photos/adam.png";
import "./Intro.css";

const textAnimation = {
    hidden: {
        opacity: 0,
        y: 25,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function Intro() {
    return (
        <section className="intro" id="home">
            <div className="intro-bg" />

            <div className="intro-container">

                <motion.div
                    className="intro-content"
                    initial="hidden"
                    animate="visible"
                    variants={{
                        visible: {
                            transition: {
                                staggerChildren: 0.15,
                                delayChildren: 0.2,
                            },
                        },
                    }}
                >
                    <motion.span
                        className="intro-greeting"
                        variants={textAnimation}
                    >
                        HELLO, I'M
                    </motion.span>

                    <motion.div
                        className="intro-slogan-wrapper"
                        initial={{
                            opacity: 0,
                            clipPath: "inset(0 100% 0 0)",
                        }}
                        animate={{
                            opacity: 1,
                            clipPath: "inset(0 0 0 0)",
                        }}
                        transition={{
                            duration: 1.2,
                            delay: 0.4,
                            ease: [0.76, 0, 0.24, 1],
                        }}
                    >
                        <h1 className="intro-slogan">
                            LIVE WITH
                            <br />
                            <span>PURPOSE.</span>
                        </h1>
                    </motion.div>

                    <motion.h2
                        className="intro-name"
                        variants={textAnimation}
                    >
                        Adhamjon <span>Sodiqov.</span>
                    </motion.h2>

                    <motion.div
                        className="intro-role"
                        variants={textAnimation}
                    >
                        Frontend Developer <span>&</span> Tour Guide
                    </motion.div>

                    <motion.div
                        className="intro-bottom-line"
                        variants={textAnimation}
                    >
                        <span />
                        <p>DESIGN. DEVELOP. EXPLORE.</p>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="intro-image-wrapper"
                    initial={{
                        opacity: 0,
                        scale: 0.92,
                        y: 35,
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 1,
                        delay: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                >
                    <motion.div
                        className="intro-image"
                        whileHover={{
                            scale: 1.025,
                            y: -5,
                        }}
                        transition={{ duration: 0.4 }}
                    >
                        <img
                            src={adamImage}
                            alt="Adhamjon Sodiqov"
                        />
                    </motion.div>

                    <div className="intro-image-caption">
                        <span>01 / 01</span>
                        <span>ADHAMJON SODIQOV</span>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
