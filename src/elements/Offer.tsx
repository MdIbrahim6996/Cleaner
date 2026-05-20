const cleaningCards = [
    {
        title: "Boost productivity with a clean, healthy workspace.",
        description:
            "Our team handles desks, meeting rooms, shared areas, and high-touch surfaces, perfect for offices of any size. We offer after-hours availability so your team won’t be interrupted.",
        category: "workspace cleaning",
        image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
    },
    {
        title: "A sparkling clean home without lifting a finger.",
        description:
            "We offer regular and deep cleaning options tailored to your schedule and lifestyle. Our team takes care of your kitchen, bathrooms, bedrooms, and common areas using eco-friendly products.",
        category: "home cleaning",
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop",
    },
    {
        title: "Leave the mess to us, so you can focus on moving.",
        description:
            "Moving is hard enough, let us take care of the mess. We deep clean everything from appliances and cabinets to floors and bathrooms so your new space feels fresh from day one.",
        category: "move in/out cleaning",
        image: "/hero.png",
    },
    {
        title: "Make a great first impression every time.",
        description:
            "From your storefront to stockrooms, we handle floor-to-ceiling cleaning for retail spaces. Keep your environment polished, welcoming, and customer ready.",
        category: "store cleaning",
        image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1200&auto=format&fit=crop",
    },
];

const CleaningOfferSection = () => {
    return (
        <section className="bg-[#e7e4de bg-[#041b4a] py-28 px-6 md:px-10">
            <div className="max-w-[1280px] mx-auto">
                {/* Top Heading */}
                <div className="text-center max-w-[780px] mx-auto">
                    <p className="text-[#d2c300] uppercase tracking-[1.8px] text-[11px] mb-5">
                        BENEFITS OF CHOOSING US
                    </p>

                    <h2 className="text-[#0a0a0a text-white text-6xl tracking-[-3px] font-semibold">
                        More than cleaning — we create comfort and peace of mind
                    </h2>

                    <p className="text-neutral-200 text-[17px] leading-[1.8] max-w-[620px] mx-auto mt-8">
                        From homes to workspaces, we provide detailed,
                        dependable cleaning — designed to fit how you live and
                        work.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20">
                    {cleaningCards.map((card, index) => (
                        <div
                            key={index}
                            className="relative rounded-[28px] overflow-hidden min-h-[620px] group"
                        >
                            {/* Background Image */}
                            <img
                                src={card.image}
                                alt={card.title}
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />

                            {/* Border */}
                            <div className="absolute inset-3 rounded-[24px] border border-white/20" />

                            {/* Content */}
                            <div className="relative z-10 flex flex-col justify-between h-full p-8">
                                {/* Top Text */}
                                <div>
                                    <h3 className="text-white text-[34px] leading-[1.05] tracking-[-1.5px] font-semibold max-w-[380px]">
                                        {card.title}
                                    </h3>
                                </div>

                                {/* Bottom */}
                                <div>
                                    <p className="text-white/70 text-[15px] leading-[1.8] max-w-[440px]">
                                        {card.description}
                                    </p>

                                    <div className="flex items-center justify-between mt-8">
                                        <div className="flex items-center gap-3">
                                            {/* Mini Icon */}
                                            <div className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={1.8}
                                                    stroke="currentColor"
                                                    className="w-4 h-4 text-white"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M3 7h18M5 7l1 13h12l1-13M10 7V4h4v3"
                                                    />
                                                </svg>
                                            </div>

                                            <span className="text-white/80 text-[14px] capitalize">
                                                {card.category}
                                            </span>
                                        </div>

                                        {/* Arrow Button */}
                                        <button className="w-12 h-12 rounded-full bg-[#f5e500] flex items-center justify-center hover:scale-110 transition">
                                            <span className="text-black text-xl">
                                                ↗
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CleaningOfferSection;
