import { motion } from "framer-motion";
import { WHY_CHOOSE_US } from "../../../data/content";

export default function WhyChooseUs() {
    return (
        <section
            id="why"
            style={{
                background: "#2D2B2A",
                padding: "80px 0",
                overflow: "hidden",
                position: "relative",
            }}
        >
            <div
                style={{
                    position: "absolute",
                    width: 500,
                    height: 300,
                    borderRadius: "50%",
                    background: "#2D2B2A",
                    filter: "blur(160px)",
                    top: -100,
                    right: -100,
                }}
            />

            <div className="section">

                <div
                    style={{
                        textAlign: "center",
                        maxWidth: 760,
                        margin: "0 auto 50px",
                    }}
                >
                    <div
                        className="editorial"
                        style={{ color: "#D97764" }}
                    >
                        WHY CHOOSE US
                    </div>

                    <h2
                        className="font-serif"
                        style={{
                            color: "white",
                            marginTop: 20,
                            fontSize: "clamp(34px,4.8vw,56px)",
                            lineHeight: 1,
                        }}
                    >
                        Beautiful interiors
                        <span
                            style={{
                                color: "#D97764",
                                fontStyle: "italic",
                            }}
                        >
              {" "}built to last.
            </span>
                    </h2>

                    <p
                        style={{
                            color: "rgba(255,255,255,.75)",
                            marginTop: 28,
                            lineHeight: 1.9,
                            fontSize: 18,
                        }}
                    >
                        From consultation to installation, we focus on
                        quality, precision and customer satisfaction in every project.
                    </p>
                </div>

                <div className="why-grid">
                    {WHY_CHOOSE_US.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.1,
                                    duration: 0.6,
                                }}
                                className="why-card"
                            >
                                <div className="why-icon">
                                    <Icon size={28} color={"#D97764"} />
                                </div>

                                <h3>{item.title}</h3>

                                <p>{item.text}</p>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}