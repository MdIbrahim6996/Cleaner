import { Mail, MapPin, Phone } from "lucide-react";

const Contact = () => {
    return (
        <section
            id="contact"
            className="relative bg-[#e3e0da] mx-auto grid items-start gap-12 py-2 md:py-20 md:grid-cols-10 md:px-12"
        >
            {/* LEFT — Contact Info */}
            <div className="col-span-4 text-brand-deep-navy md:sticky top-20 mt-2 mb-5 space-y-4 px-4 md:space-y-8">
                {/* Chat */}
                <div className="flex items-start gap-4">
                    <Mail className="mt-1 h-6 w-6" />

                    <div>
                        <h4 className="font-zalando text-lg font-semibold">
                            Chat With Us
                        </h4>
                        <p className="font-manrope text-sm">
                            Our friendly team is here to help.
                        </p>
                        <a
                            href="mailto:geotech.solutions@hotmail.com"
                            className="font-manrope mt-1 block font-medium hover:underline"
                        >
                            business@email.com
                        </a>
                    </div>
                </div>

                {/* Visit */}
                <div className="text-brand-deep-navy flex items-start gap-4">
                    <MapPin className="mt-1 h-6 w-6" />
                    <div>
                        <h4 className="font-zalando text-lg font-semibold">
                            Visit Us
                        </h4>
                        <p className="font-manrope text-sm text-[--color-brand-slate]">
                            Come say hello at our office HQ
                        </p>
                        <p className="font-manrope mt-1 font-medium">
                            221B Baker Street, Marylebone,
                            <br /> London NW1 6XE, United Kingdom
                        </p>
                    </div>
                </div>

                {/* Call */}
                <div className="flex items-start gap-4">
                    <Phone className="mt-1 h-6 w-6" />
                    <div>
                        <h4 className="font-zalando text-lg font-semibold">
                            Call Us
                        </h4>
                        <p className="font-marope text-sm text-[--color-brand-slate]">
                            MON - FRI 9:00 AM to 5:00 PM
                        </p>
                        <a
                            href="tel:9163646409"
                            className="font-manrope mt-1 block font-medium"
                        >
                            12345 67890
                        </a>
                    </div>
                </div>
            </div>

            {/* RIGHT — Form */}
            <div className="col-span-6 bg-[#041b4a] text-white max-h-screen max-w-screen p-4 py-20 shadow-sm md:rounded-xl md:p-8">
                <h3 className="font-raleway mb-2 text-2xl font-semibold md:text-3xl">
                    Connect with Our Cleaning Experts & Support Team
                </h3>
                <p className="font-inter mb-8 text-sm md:md:text-base -lg">
                    Get reliable cleaning solutions tailored to your home or
                    workspace. Our professional team delivers spotless results,
                    flexible scheduling, and a stress-free experience every
                    time.
                </p>

                <form className="space-y-6" autoComplete="off">
                    <div className="flex items-center gap-4">
                        <div className="flex-1">
                            <label htmlFor="name" className="text-sm">
                                Full Name <sup>*</sup>
                            </label>
                            <input
                                type="text"
                                id="name"
                                required={true}
                                className="border-brand-light-lime font-inter w-full border-b bg-transparent text-sm focus:outline-none md:text-base"
                            />
                        </div>
                        <div className="flex-1">
                            <label htmlFor="phone number" className="text-sm">
                                Phone Number <sup>*</sup>
                            </label>
                            <input
                                type="tel"
                                maxLength={10}
                                minLength={10}
                                id="phone number"
                                required={true}
                                className="border-brand-light-lime font-inter w-full border-b bg-transparent text-sm focus:outline-none md:text-base"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex-1">
                            <label htmlFor="email" className="text-sm">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                className="border-brand-light-lime font-inter w-full border-b bg-transparent text-sm focus:outline-none md:text-base"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="notes" className="text-sm">
                            Message
                        </label>
                        <textarea
                            rows={5}
                            id="notes"
                            className="border-brand-light-lime font-inter w-full border-b bg-transparent text-sm focus:outline-none md:text-base"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            aria-label="Book Solar MOT"
                            type="submit"
                            className="cursor-pointer bg-yellow-300 text-blue-950 hover:bg-brand-highlight text-brand-navy font-inter w-full rounded-md py-3 font-semibold transition-colors"
                        >
                            Get Consultation
                        </button>
                        <button
                            aria-label="Get a Plan Quote"
                            type="submit"
                            className="cursor-pointer border-yellow-300 text-yellow-300 hover:bg-yellow-300 hover:text-blue-900 w-full rounded-md border py-3 font-semibold transition-colors"
                        >
                            Enroll in Training
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Contact;
