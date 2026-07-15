import { MessageCircle, Phone, MapPin } from "lucide-react";
import { CONTACT } from "../../data/content";

export default function Footer() {
    return (
        <footer className="footer">

            <div className="section footer-grid">

                {/* Left */}

                <div>

                    <h2 className="footer-logo">
                        Kashish <span>Wall Decor</span>
                    </h2>

                    <p className="footer-text">
                        A Complete Unit of Interior & Exterior.
                        Crafting warm, honest interiors and exteriors
                        for Karnal & neighbouring cities.
                    </p>

                    <div className="footer-buttons">

                        <a
                            href={`https://wa.me/${CONTACT.phones[0].whatsapp}`}
                            target="_blank"
                            rel="noreferrer"
                            className="footer-wa"
                        >
                            <MessageCircle size={18}/>
                            WhatsApp
                        </a>

                        <a
                            href={`tel:${CONTACT.phones[0].number}`}
                            className="footer-call"
                        >
                            <Phone size={18}/>
                            Call Bittu
                        </a>

                    </div>

                </div>

                {/* Explore */}

                <div>

                    <h4>Explore</h4>

                    <ul>

                        <li><a href="#home">Home</a></li>

                        <li><a href="#services">Services</a></li>

                        <li><a href="#gallery">Gallery</a></li>

                        <li><a href="#about">About</a></li>

                        <li><a href="#contact">Contact</a></li>

                    </ul>

                </div>

                {/* Contact */}

                <div>

                    <h4>Visit</h4>

                    <p>

                        <MapPin
                            size={16}
                            style={{marginRight:8}}
                        />

                        {CONTACT.address}

                    </p>

                    <br/>

                    <p>{CONTACT.phones[0].number}</p>

                    <p>{CONTACT.phones[1].number}</p>

                    <br/>

                    <p>{CONTACT.hours}</p>

                </div>

            </div>

            <div className="footer-bottom">

                <div className="section footer-copy">

          <span>

            © {new Date().getFullYear()} Kashish Wall Decor.
            All rights reserved.

          </span>

                    <span>

            Made with ❤️ in Karnal.

          </span>

                </div>

            </div>

        </footer>
    );
}