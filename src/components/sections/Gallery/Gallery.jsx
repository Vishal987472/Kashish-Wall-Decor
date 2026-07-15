import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import {
    GALLERY,
    GALLERY_CATEGORIES,
} from "../../../data/content";

export default function Gallery() {
    const [category, setCategory] = useState("All");
    const [selected, setSelected] = useState(null);

    const images =
        category === "All"
            ? GALLERY
            : GALLERY.filter((item) => item.category === category);

    return (
        <section
            id="gallery"
            style={{
                padding: "80px 0",
                background: "#F0EFEA",
            }}
        >
            <div className="section">

                <div style={{ maxWidth: 700 }}>

                    <div className="editorial">
                        OUR WORK
                    </div>

                    <h2
                        className="font-serif"
                        style={{
                            marginTop: 20,
                            fontSize: "clamp(48px,6vw,72px)",
                            lineHeight: 1,
                        }}
                    >
                        A quiet gallery of our

                        <span
                            style={{
                                color: "var(--terracotta)",
                                fontStyle: "italic",
                            }}
                        >
              {" "}favourite finishes.
            </span>

                    </h2>

                </div>

                {/* Filters */}

                <div className="gallery-filter">

                    {GALLERY_CATEGORIES.map((item) => (

                        <button
                            key={item}
                            onClick={() => setCategory(item)}
                            className={
                                category === item
                                    ? "active"
                                    : ""
                            }
                        >
                            {item}
                        </button>

                    ))}

                </div>

                {/* Images */}

                <div className="gallery-grid">

                    {images.map((image) => (

                        <motion.div
                            key={image.image}
                            layout
                            whileHover={{
                                y: -8,
                            }}
                            className="gallery-card"
                            onClick={() => setSelected(image)}
                        >
                            <img
                                src={image.image}
                                alt={image.title}
                            />

                            <div className="gallery-overlay">

                                <h3>{image.title}</h3>

                            </div>

                        </motion.div>

                    ))}

                </div>

            </div>

            {/* Lightbox */}

            <AnimatePresence>

                {selected && (

                    <motion.div
                        className="lightbox"
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        exit={{
                            opacity: 0,
                        }}
                        onClick={() => setSelected(null)}
                    >

                        <button>

                            <X />

                        </button>

                        <img
                            src={selected.image}
                            alt=""
                        />

                    </motion.div>

                )}

            </AnimatePresence>

        </section>
    );
}