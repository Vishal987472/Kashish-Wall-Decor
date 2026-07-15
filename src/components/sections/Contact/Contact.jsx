import { useForm } from "react-hook-form";
import { MapPin, Phone, Clock } from "lucide-react";
import { CONTACT } from "../../../data/content";

export default function Contact() {

    const { register, handleSubmit } = useForm();

    const submit = data => {

        const msg = `Hi Kashish Wall Decor,

Name: ${data.name}

Phone: ${data.phone}

Service: ${data.service}

Message:
${data.message}`;

        window.open(
            `https://wa.me/918708139083?text=${encodeURIComponent(msg)}`,
            "_blank"
        );
    };

    return (

        <section id="contact" className="contact-section">

            <div className="section contact-grid">

                {/* LEFT */}

                <div>

                    <div className="editorial">
                        CONTACT
                    </div>

                    <h2 className="font-serif contact-title">

                        Come say hello,

                        or send us a <i>quick note.</i>

                    </h2>

                    <p className="contact-text">

                        Walk into our workshop, ring us up, or send a WhatsApp —
                        whichever feels easiest.

                    </p>

                    <div className="contact-info">

                        <div>

                            <MapPin/>

                            <div>

                                <h4>Workshop</h4>

                                <p>{CONTACT.address}</p>

                            </div>

                        </div>

                        <div>

                            <Phone/>

                            <div>

                                <h4>Call Us</h4>

                                <p>{CONTACT.phones[0].number}</p>

                                <p>{CONTACT.phones[1].number}</p>

                            </div>

                        </div>

                        <div>

                            <Clock/>

                            <div>

                                <h4>Working Hours</h4>

                                <p>{CONTACT.hours}</p>

                            </div>

                        </div>

                    </div>

                    <iframe

                        title="map"

                        src={CONTACT.map}

                        loading="lazy"

                        allowFullScreen

                    />

                </div>

                {/* RIGHT */}

                <form
                    className="contact-form"
                    onSubmit={handleSubmit(submit)}
                >

                    <h3 className="font-serif">

                        Tell us a little about your space.

                    </h3>

                    <input

                        placeholder="Your Name"

                        {...register("name")}

                    />

                    <input

                        placeholder="Phone Number"

                        {...register("phone")}

                    />

                    <select {...register("service")}>

                        <option>

                            Choose a service

                        </option>

                        {CONTACT.services.map(item=>

                            <option key={item}>

                                {item}

                            </option>

                        )}

                    </select>

                    <textarea

                        rows={6}

                        placeholder="Your Message"

                        {...register("message")}

                    />

                    <button>

                        Send via WhatsApp

                    </button>

                </form>

            </div>

        </section>

    );
}