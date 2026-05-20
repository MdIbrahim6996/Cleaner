const SpecializeSection = () => {
    const services = [
        {
            title: "HOME CLEANING",
            description:
                "Apartment, condos, and houses — busy people who want their home to feel fresh again.",
        },
        {
            title: "WORKSPACE CLEANING",
            description:
                "Maintain a clean, healthy workspace that supports productivity and professionalism.",
        },
        {
            title: "STORE CLEANING",
            description:
                "Retail shops, studios, and showrooms — spotless spaces that make a great impression.",
        },
    ];

    return (
        <section className="bg-[#e3e0da] px-8 py-24">
            <div className="max-w-7xl mx-auto">
                {/* Heading */}
                <div className="max-w-[720px flex justify-between items-center w-full">
                    <h2 className="text-[82px] leading-[0.95] tracking-[-4px] font-semibold text-[#0d0d0d]">
                        Spaces we
                        <br />
                        specialize in
                    </h2>

                    {/* Small Text */}
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-3 shrink-0">
                            <p className="text-[11px] uppercase tracking-[1.5px] text-neutral-500">
                                Who we help
                            </p>

                            <div className="w-12 h-[1px] bg-[#d2c200]" />
                        </div>

                        <p className="text-[17px] leading-[1.6] text-neutral-600 max-w-[620px]">
                            We work with busy homeowners, growing businesses,
                            and commercial properties who need a space that’s
                            consistently clean and well cared for.
                        </p>
                    </div>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-[#f2f2f0] rounded-[18px] p-8 border border-[#e6e6e6] hover:-translate-y-1 transition duration-300"
                        >
                            {/* Icon */}
                            <div className="w-14 h-14 rounded-full bg-[#f8ed47] flex items-center justify-center mb-8">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={1.8}
                                    stroke="currentColor"
                                    className="w-7 h-7 text-black"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3 7h18M5 7l1 13h12l1-13M9 11v6M15 11v6M10 7V4h4v3"
                                    />
                                </svg>
                            </div>

                            {/* Title */}
                            <h3 className="text-[22px] font-semibold tracking-[-0.5px] text-black">
                                {service.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-5 text-[15px] leading-[1.7] text-neutral-600">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
                <div className="grid md:grid-cols-2 gap-20 items-center mt-24">
                    {/* Left Content */}
                    <div className="max-w-[560px]">
                        {/* Small Label */}
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-[2px] bg-[#e5d300]" />

                            <p className="uppercase tracking-[1.5px] text-[12px] text-neutral-500 font-medium">
                                Why homeowners trust us
                            </p>
                        </div>

                        {/* Heading */}
                        <h3 className="font-body text-5xl leading-[0.95] tracking-[-3px] text-[#0b0b0b] font-semibold">
                            A cleaner home.
                            <br />
                            Less stress. Better living.
                        </h3>

                        {/* Description */}
                        <p className="mt-5 text-neutral-500 text-[17px] leading-6 font-body">
                            We help homeowners maintain healthier, fresher, and
                            more comfortable living spaces with reliable
                            cleaning services tailored to busy lifestyles.
                        </p>

                        {/* Features */}
                        <div className="space-y-3 mt-12">
                            {[
                                {
                                    title: "Professional home cleaning",
                                    desc: "Detailed room-by-room cleaning with trained professionals.",
                                },
                                {
                                    title: "Eco-friendly products",
                                    desc: "Safe for children, pets, and sensitive surfaces.",
                                },
                                {
                                    title: "Flexible scheduling",
                                    desc: "Weekly, bi-weekly, monthly, or one-time visits.",
                                },
                                {
                                    title: "Trusted & insured team",
                                    desc: "Reliable experts who respect your home and privacy.",
                                },
                            ].map((item, index) => (
                                <div key={index} className="flex gap-4">
                                    {/* Check Icon */}
                                    <div className="w-7 h-7 rounded-full border border-[#cfd300] flex items-center justify-center shrink-0 mt-1">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth={2.5}
                                            stroke="currentColor"
                                            className="w-3.5 h-3.5 text-[#b7bd00]"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M4.5 12.75l6 6 9-13.5"
                                            />
                                        </svg>
                                    </div>

                                    {/* Text */}
                                    <div>
                                        <h4 className="text-[18px] font-semibold text-[#111]">
                                            {item.title}
                                        </h4>

                                        <p className="text-neutral-500 text-[15px] leading-[1.7] mt-1">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <button className="bg-[#f6e600] hover:bg-[#ebdb00] transition px-10 py-5 rounded-full text-black font-semibold text-[15px] mt-14">
                            Know About Us
                        </button>
                    </div>

                    {/* Right Image */}
                    <div className="rounded-2xl overflow-hidden h-160">
                        <img
                            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop"
                            alt="Cleaning"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SpecializeSection;
