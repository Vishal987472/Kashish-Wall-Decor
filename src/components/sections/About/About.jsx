import { ABOUT_IMAGE, STATS } from "../../../data/content";
import { motion } from "framer-motion";

export default function About() {
    return (
        <section
            id="about"
            style={{
                background: "#F0EFEA",
                padding: "100px 0",
            }}
        >
            <div className="section">

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "80px",
                        alignItems: "center",
                    }}
                    className="about-grid"
                >
                    {/* Image */}

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: .8 }}
                    >
                        <div
                            className="shadow-soft"
                            style={{
                                overflow: "hidden",
                                borderRadius: "30px",
                            }}
                        >
                            <img
                                src={ABOUT_IMAGE}
                                alt=""
                                style={{
                                    width: "100%",
                                    height: "650px",
                                    objectFit: "cover",
                                }}
                            />
                        </div>
                    </motion.div>

                    {/* Content */}

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: .15, duration: .8 }}
                    >
                        <div className="editorial">
                            ABOUT US
                        </div>

                        <h2
                            className="font-serif"
                            style={{
                                marginTop: 20,
                                fontSize: "clamp(46px,6vw,72px)",
                                lineHeight: 1,
                                letterSpacing: "-2px",
                            }}
                        >
                            Interior spaces

                            <br />

                            that feel

                            <span
                                style={{
                                    color: "var(--terracotta)",
                                    fontStyle: "italic",
                                }}
                            >
                {" "}timeless.
              </span>

                        </h2>

                        <p
                            style={{
                                marginTop: 40,
                                fontSize: 18,
                                lineHeight: 1.9,
                                color: "var(--graphite)",
                            }}
                        >
                            Kashish Wall Decor has been transforming homes,
                            offices and commercial spaces with premium
                            interior and exterior finishes.

                            Every installation is completed with precision,
                            high-quality materials and an eye for detail.
                        </p>

                        <p
                            style={{
                                marginTop: 25,
                                fontSize: 18,
                                lineHeight: 1.9,
                                color: "var(--graphite)",
                            }}
                        >
                            From PVC panels to luxury wallpapers,
                            wooden flooring and ACP cladding,
                            we create spaces that look elegant
                            and remain beautiful for years.
                        </p>

                        {/* Stats */}

                        <div
                            style={{
                                marginTop: 60,
                                display: "grid",
                                gridTemplateColumns: "repeat(4,1fr)",
                                gap: "25px",
                            }}
                        >
                            {STATS.map((item) => (

                                <div key={item.label}>

                                    <div
                                        className="font-serif"
                                        style={{
                                            fontSize: 48,
                                            color: "var(--charcoal)",
                                        }}
                                    >
                                        {item.value}
                                    </div>

                                    <div
                                        style={{
                                            marginTop: 10,
                                            fontSize: 13,
                                            textTransform: "uppercase",
                                            letterSpacing: ".18em",
                                            color: "var(--graphite)",
                                        }}
                                    >
                                        {item.label}
                                    </div>

                                </div>

                            ))}
                        </div>

                    </motion.div>

                </div>

            </div>
        </section>
    );
}