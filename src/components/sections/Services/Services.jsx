import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { SERVICES } from "../../../data/content";

export default function Services() {
    return (
        <section
            id="services"
            style={{
                padding: "50px 0",
                background: "#F9F8F6",
            }}
        >
            <div className="section">

                <div
                    style={{
                        maxWidth: 700,
                        marginBottom: 70,
                    }}
                >
                    <div className="editorial">
                        OUR SERVICES
                    </div>

                    <h2
                        className="font-serif"
                        style={{
                            marginTop: 18,
                            fontSize: "clamp(48px,6vw,74px)",
                            lineHeight: 1,
                            letterSpacing: "-2px",
                        }}
                    >
                        Everything your

                        <span
                            style={{
                                color: "var(--terracotta)",
                                fontStyle: "italic",
                            }}
                        >
              {" "}space deserves.
            </span>
                    </h2>
                </div>

                <div
                    className="services-grid"
                >
                    {SERVICES.map((service, index) => (

                        <motion.div
                            key={service.id}
                            initial={{
                                opacity: 0,
                                y: 40,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            viewport={{
                                once: true,
                            }}
                            transition={{
                                delay: index * .08,
                            }}
                            className="service-card"
                        >
                            <div className="zoom">

                                <img
                                    src={service.image}
                                    alt={service.title}
                                />

                            </div>

                            <div className="service-content">

                                <div
                                    className="editorial"
                                    style={{
                                        marginBottom: 12,
                                    }}
                                >
                                    {service.subtitle}
                                </div>

                                <h3 className="font-serif">

                                    {service.title}

                                </h3>

                                <button>

                                    View Details

                                    <ArrowUpRight size={18}/>

                                </button>

                            </div>

                        </motion.div>

                    ))}
                </div>

            </div>
        </section>
    );
}