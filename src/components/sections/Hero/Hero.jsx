import { ArrowUpRight, Phone } from "lucide-react";
import {
    BUSINESS,
    HERO_IMAGE,
    buildWhatsAppLink,
} from "../../../data/content";

export default function Hero() {
    const phone = BUSINESS.contacts[0].phone;

    return (
        <section
            id="home"
            className="relative overflow-hidden pt-28 pb-24"
            style={{
                background: "#2B231E",
            }}
        >
            <div className="section grid lg:grid-cols-2 gap-24 items-center min-h-[80vh]">

                {/* LEFT */}

                <div className="reveal">

                    <div
                        className="editorial"
                        style={{
                            color: "#C97852",
                        }}
                    >
                        KARNAL • INTERIOR & EXTERIOR
                    </div>

                    <h1
                        className="font-serif"
                        style={{
                            fontSize: "clamp(72px,7vw,90px)",
                            lineHeight: 0.95,
                            letterSpacing: "-2px",
                            color: "#fff",
                            marginTop: 22,
                            fontWeight: 500,
                        }}
                    >
                        Kashish Wall

                        <br />

                        Decor
                    </h1>

                    <h2
                        className="font-serif"
                        style={{
                            marginTop: 28,
                            fontSize: "clamp(28px,3vw,40px)",
                            color: "#C97852",
                            fontStyle: "italic",
                            fontWeight: 400,
                        }}
                    >
                        A Complete Unit of Interior & Exterior
                    </h2>

                    <p
                        style={{
                            marginTop: 28,
                            maxWidth: 560,
                            color: "rgba(255,255,255,.82)",
                            lineHeight: 1.8,
                            fontSize: 20,
                        }}
                    >
                        Transforming homes & offices across Karnal with premium
                        PVC Panels, Wallpapers, Wooden Flooring, Blinds,
                        HPL Cladding, ACP and Artificial Grass.
                    </p>

                    <div className="flex flex-wrap gap-5 mt-12">

                        <a
                            href={buildWhatsAppLink(
                                phone,
                                "Hi Kashish Wall Decor, I would like to get a quotation."
                            )}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary flex items-center gap-2"
                            style={{
                                height: 60,
                                padding: "0 34px",
                                borderRadius: 14,
                            }}
                        >
                            Get Free Quote

                            <ArrowUpRight size={18} />
                        </a>

                        <a
                            href={`tel:${phone}`}
                            className="btn-outline flex items-center gap-2"
                            style={{
                                height: 60,
                                padding: "0 34px",
                                borderRadius: 14,
                                border: "2px solid rgba(255,255,255,.6)",
                                color: "#fff",
                            }}
                        >
                            <Phone size={18} />

                            Call Now
                        </a>

                    </div>

                </div>

                {/* RIGHT */}

                <div className="reveal">

                    <div
                        style={{
                            overflow: "hidden",
                            borderRadius: 22,
                            boxShadow: "0 35px 80px rgba(0,0,0,.35)",
                        }}
                    >
                        <img
                            src={HERO_IMAGE}
                            alt="Kashish Wall Decor"
                            style={{
                                width: "100%",
                                height: 540,
                                objectFit: "cover",
                                display: "block",
                            }}
                        />
                    </div>

                </div>

            </div>
        </section>
    );
}