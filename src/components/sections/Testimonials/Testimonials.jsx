import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "../../../data/content";

export default function Testimonials() {
    const [active, setActive] = useState(0);

    const next = () =>
        setActive((active + 1) % TESTIMONIALS.length);

    const prev = () =>
        setActive(
            (active - 1 + TESTIMONIALS.length) %
            TESTIMONIALS.length
        );

    return (
        <section
            id="testimonials"
            style={{
                padding: "80px 0",
                background: "#F8F6F2",
            }}
        >
            <div className="section">

                <div
                    style={{
                        textAlign: "center",
                        marginBottom: 50,
                    }}
                >
                    <div className="editorial">
                        KIND WORDS
                    </div>

                    <h2
                        className="font-serif"
                        style={{
                            marginTop: 18,
                            fontSize: "clamp(42px,5vw,62px)",
                            color: "#2C2A29",
                        }}
                    >
                        Straight from our{" "}
                        <span
                            style={{
                                color: "#B85042",
                                fontStyle: "italic",
                            }}
                        >
              clients' living rooms.
            </span>
                    </h2>
                </div>

                <AnimatePresence mode="wait">

                    <motion.div
                        key={active}
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -25 }}
                        transition={{ duration: .5 }}
                        className="testimonial-card"
                    >

                        <Quote
                            size={60}
                            color="#D97764"
                            opacity={0.25}
                        />

                        <p className="testimonial-text">
                            {TESTIMONIALS[active].quote}
                        </p>

                        <h4>{TESTIMONIALS[active].name}</h4>

                        <span>
              {TESTIMONIALS[active].role}
            </span>

                    </motion.div>

                </AnimatePresence>

                <div className="testimonial-bottom">

                    <div className="dots">

                        {TESTIMONIALS.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setActive(index)}
                                className={
                                    active === index
                                        ? "dot active-dot"
                                        : "dot"
                                }
                            />
                        ))}

                    </div>

                    <div className="arrows">

                        <button onClick={prev}>
                            <ChevronLeft />
                        </button>

                        <button onClick={next}>
                            <ChevronRight />
                        </button>

                    </div>

                </div>

            </div>
        </section>
    );
}