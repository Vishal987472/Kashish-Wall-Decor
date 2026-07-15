import { useEffect, useState } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";

import {
    NAV_LINKS,
    BUSINESS,
    buildWhatsAppLink,
} from "../../data/content";

import useActiveSection from "../../hooks/useActiveSection";

export default function Header() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const active = useActiveSection(NAV_LINKS.map((l) => l.id));

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollTo = (id) => {
        setOpen(false);

        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
        });
    };

    const phone = BUSINESS.contacts[0].phone;

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
                scrolled
                    ? "bg-white/95 backdrop-blur-xl shadow-sm"
                    : "bg-white/90 backdrop-blur-lg"
            }`}
            style={{
                borderBottom: "1px solid rgba(0,0,0,.06)",
            }}
        >
            <div className="section">
                <div className="h-[82px] flex items-center justify-between">

                    {/* Logo */}

                    <button
                        onClick={() => scrollTo("home")}
                        className="text-left"
                    >
                        <h1
                            className="font-serif"
                            style={{
                                fontSize: 42,
                                lineHeight: 1,
                                color: "#2C2522",
                                fontWeight: 500,
                            }}
                        >
                            Kashish{" "}
                            <span
                                style={{
                                    color: "#C86B52",
                                    fontStyle: "italic",
                                }}
                            >
                                Wall Decor
                            </span>
                        </h1>

                        <p
                            style={{
                                marginTop: 6,
                                fontSize: 11,
                                letterSpacing: "5px",
                                textTransform: "uppercase",
                                color: "#777",
                            }}
                        >
                            Interior · Exterior · Karnal
                        </p>
                    </button>

                    {/* Desktop Nav */}

                    <nav className="hidden lg:flex items-center gap-10">

                        {NAV_LINKS.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => scrollTo(link.id)}
                                style={{
                                    color:
                                        active === link.id
                                            ? "#C86B52"
                                            : "#2C2522",
                                    borderBottom:
                                        active === link.id
                                            ? "2px solid #C86B52"
                                            : "2px solid transparent",
                                    paddingBottom: 8,
                                    transition: ".3s",
                                    fontWeight:
                                        active === link.id
                                            ? 600
                                            : 500,
                                }}
                            >
                                {link.label}
                            </button>
                        ))}

                    </nav>

                    {/* Right Buttons */}

                    <div className="hidden lg:flex items-center gap-3">

                        <a
                            href={`tel:${phone}`}
                            className="flex items-center gap-2"
                            style={{
                                height: 50,
                                padding: "0 22px",
                                borderRadius: 999,
                                border: "1px solid #ddd",
                                color: "#2C2522",
                                background: "#fff",
                                fontWeight: 500,
                            }}
                        >
                            <Phone size={18} />

                            Call Now
                        </a>

                        <a
                            href={buildWhatsAppLink(phone)}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2"
                            style={{
                                height: 50,
                                padding: "0 24px",
                                borderRadius: 999,
                                background: "#C86B52",
                                color: "#fff",
                                fontWeight: 600,
                            }}
                        >
                            <MessageCircle size={18} />

                            WhatsApp
                        </a>

                    </div>

                    {/* Mobile */}

                    <button
                        className="lg:hidden"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <X /> : <Menu />}
                    </button>

                </div>
            </div>

            {open && (
                <div className="lg:hidden bg-white border-t">

                    {NAV_LINKS.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => scrollTo(link.id)}
                            className="block w-full text-left px-6 py-4 border-b"
                        >
                            {link.label}
                        </button>
                    ))}

                </div>
            )}
        </header>
    );
}