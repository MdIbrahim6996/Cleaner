const pricingPlans = [
    {
        title: "HOME CLEANING",
        subtitle: "for homes that deserve better",
        price: "120",
        period: "per session",
        button: "Book my home clean",
        features: [
            "Ideal for apartments, condos, and houses.",
            "Kitchen, bathroom, bedroom, and living area",
            "One-time, weekly, or bi-weekly plans available",
        ],
    },
    {
        title: "WORKSPACE CLEANING",
        subtitle: "for growing teams & busy professionals",
        price: "0.20",
        period: "per sq.ft (min. 1000 sq. ft)",
        button: "Get a workspace quote",
        features: [
            "Perfect for offices, coworking spaces, and studios",
            "Desk areas, shared spaces, restrooms, glass, entryways",
            "Monthly contract options available",
        ],
    },
    {
        title: "STORE CLEANING",
        subtitle: "for shops, studios & showrooms",
        price: "140",
        period: "per visit",
        button: "Schedule a store clean",
        features: [
            "Tailored for retail shops, salons, and showrooms",
            "Display areas, glass cleaning, restrooms, stock areas",
            "Evening or early morning slots available",
        ],
    },
    {
        title: "MOVE - IN/OUT CLEANING",
        subtitle: "for smooth moves & spotless handoffs",
        price: "180",
        period: "per session",
        button: "Book a move clean",
        features: [
            "For tenants, landlords, and homeowners in transition",
            "Deep cleaning of all rooms, appliance and surfaces",
            "Custom pricing available for larger properties",
        ],
    },
];

const PricingTestimonials = () => {
    return (
        <>
            {/* ================= PRICING SECTION ================= */}
            <section className="bg-[#041b4a] px-8 pt-40 pb-20">
                <div className="max-w-[1280px] mx-auto">

                    {/* Heading */}
                    <div className="text-center max-w-[760px] mx-auto mb-16">
                        <p className="text-[#f4e500] text-[11px] tracking-[1.6px] uppercase mb-6">
                            Where value meets a spotless home
                        </p>

                        <h2 className="text-white text-[78px] leading-[0.95] tracking-[-4px] font-semibold">
                            Only pay for the
                            <br />
                            clean you need
                        </h2>

                        <p className="text-white/70 text-[17px] leading-[1.7] mt-8 max-w-[580px] mx-auto">
                            Whether it’s a quick refresh or a full deep clean,
                            choose the plan that fits your needs — no hidden
                            fees, no surprises.
                        </p>
                    </div>

                    {/* Pricing Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                        {pricingPlans.map((plan, index) => (
                            <div
                                key={index}
                                className="bg-[#ececeb] rounded-xl p-6 flex flex-col"
                            >
                                {/* Top */}
                                <div className="pb-6 border-b border-neutral-300">
                                    <h3 className="text-[18px] font-semibold leading-[1.1]">
                                        {plan.title}
                                    </h3>

                                    <p className="text-[13px] text-neutral-500 mt-2 leading-[1.5]">
                                        {plan.subtitle}
                                    </p>
                                </div>

                                {/* Price */}
                                <div className="pt-6">
                                    <div className="flex items-end gap-1">
                                        <span className=" font-heading text-[52px] leading-none font-semibold tracking-[-2px]">
                                            £{plan.price}
                                        </span>
                                    </div>

                                    <p className="text-[13px] text-neutral-500 mt-2">
                                        {plan.period}
                                    </p>

                                    {/* Button */}
                                    <button className="w-full bg-[#f5e500] hover:bg-[#ebdc00] transition rounded-full py-4 text-[14px] font-semibold mt-8">
                                        {plan.button}
                                    </button>

                                    {/* Features */}
                                    <ul className="space-y-5 mt-8">
                                        {plan.features.map((feature, idx) => (
                                            <li
                                                key={idx}
                                                className="flex gap-3 text-[14px] leading-[1.6] text-neutral-700"
                                            >
                                                <span className="text-[#e0d000]">
                                                    ✦
                                                </span>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom CTA */}
                    <div className="bg-[#ececeb] rounded-xl mt-6 px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h4 className="text-[18px] font-semibold">
                                NOT SEEING EXACTLY WHAT YOU NEED?
                            </h4>

                            <p className="text-[14px] text-neutral-500 mt-2">
                                Let’s build a cleaning plan that works for you.
                            </p>
                        </div>

                        <button className="bg-[#041b4a] text-[#f4e500] rounded-full px-10 py-4 text-[14px] font-medium">
                            Schedule a call
                        </button>
                    </div>
                </div>
            </section>

            {/* ================= TESTIMONIALS ================= */}
            <section className="bg-[#e3e0da] px-8 py-28">
                <div className="max-w-[1280px] mx-auto">
                    {/* Heading */}
                    <div className="text-center max-w-[820px] mx-auto">
                        <p className="text-[#cbbd00] text-[11px] uppercase tracking-[1.8px] mb-6">
                            Testimonials
                        </p>

                        <h2 className="text-[82px] leading-[0.95] tracking-[-4px] font-semibold text-[#0b0b0b]">
                            Real clients.
                            <br />
                            Real clean results.
                        </h2>

                        <p className="text-neutral-500 text-[18px] leading-[1.7] mt-8">
                            Here’s what happy customers are saying about our
                            top-rated cleaning service.
                        </p>
                    </div>

                    {/* Testimonial Card */}
                    <div className="bg-[#f1f1ef] rounded-[34px] overflow-hidden mt-20 grid lg:grid-cols-[420px_1fr]">
                        {/* Left Image */}
                        <div className="relative h-[580px]">
                            <img
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop"
                                alt="Client"
                                className="w-full h-full object-cover"
                            />

                            {/* Overlay Box */}
                            <div className="absolute inset-6 border border-[#d6c400] rounded-[28px]" />

                            {/* Bottom Name */}
                            <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                                <div>
                                    <p className="text-[#f4e500] text-[24px] font-semibold">
                                        SARAH M.
                                    </p>

                                    <p className="text-white/80 text-[15px]">
                                        Brooklyn NY
                                    </p>
                                </div>

                                <div className="bg-[#f4e500] text-black rounded-xl px-4 py-3 font-semibold text-[22px]">
                                    4.9°
                                </div>
                            </div>
                        </div>

                        {/* Right Content */}
                        <div className="p-14 lg:p-20 flex flex-col justify-center">
                            {/* Rating */}
                            <div className="flex items-center gap-3 mb-10">
                                <div className="flex text-[#e0d000] text-[18px]">
                                    ★★★★★
                                </div>

                                <p className="text-[13px] uppercase tracking-[1px] text-neutral-500">
                                    Rated 4.9 / 5 by 1200+ happy clients
                                </p>
                            </div>

                            {/* Quote */}
                            <h3 className="text-[52px] leading-[1.05] tracking-[-2px] font-semibold text-[#0b0b0b] max-w-[760px]">
                                The team was quick, professional, and left our
                                home spotless — truly the best cleaning service
                                we’ve used.
                            </h3>

                            {/* Description */}
                            <p className="text-[18px] leading-[1.8] text-neutral-500 max-w-[700px] mt-10">
                                They showed up right on time, brought all their
                                own supplies, and cleaned places I didn’t even
                                think of. Highly recommended for busy
                                professionals like me.
                            </p>

                            {/* Avatars */}
                            <div className="flex items-center gap-3 mt-12">
                                {[1, 2, 3, 4, 5].map((item) => (
                                    <img
                                        key={item}
                                        src={`https://i.pravatar.cc/100?img=${
                                            item + 20
                                        }`}
                                        className="w-12 h-12 rounded-full border-2 border-white object-cover"
                                        alt=""
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default PricingTestimonials;
