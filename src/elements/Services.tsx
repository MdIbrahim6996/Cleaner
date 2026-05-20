const services = [
    {
        number: "01",
        title: "Home cleaning",
        description: "Thoughtful cleaning for your most personal spaces.",
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop",
    },
    {
        number: "02",
        title: "Workspace cleaning",
        description: "Energy-saving environments and productivity.",
        image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
    },
    {
        number: "03",
        title: "Store cleaning",
        description: "Minimal, welcoming retail environments every day.",
        image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200&auto=format&fit=crop",
    },
    {
        number: "04",
        title: "Move-in/out cleaning",
        description: "Leave or settle into a spotless home.",
        image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1200&auto=format&fit=crop",
    },
];

const ServicesSection = () => {
    return (
        <section className="bg-[#041b4a] px- py-10">
            <div className="mx-auto rounded-[10px] overflow-hidden">
                {/* Navbar */}

                {/* Main Content */}
                <div className="px-10 pt-14 pb-12">
                    {/* Small Label */}
                    <p className="text-[#f4e500] text-[11px] uppercase tracking-[1.6px] mb-6">
                        Our services designed around your space
                    </p>

                    {/* Heading */}
                    <div className="flex justify-between gap-20">
                        <div>
                            <h2 className="text-white text-[82px] leading-[0.92] tracking-[-4px] font-semibold max-w-[720px]">
                                A clear look at what we can clean for you
                            </h2>
                        </div>

                        <div className="max-w-[320px] flex flex-col justify-end">
                            <p className="text-white/65 text-[16px] leading-[1.8]">
                                Our services bring freshness, hygiene, and peace
                                of mind to every corner of your world.
                            </p>

                            <button className="bg-[#f4e500] hover:bg-[#e5d700] transition mt-10 rounded-full py-5 text-[15px] font-semibold text-black">
                                View our pricing
                            </button>
                        </div>
                    </div>

                    {/* Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-16">
                        {services.map((service, index) => (
                            <div key={index}>
                                {/* Top */}
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="text-white text-[24px] font-semibold leading-[1.1]">
                                            {service.number}
                                        </h3>

                                        <h4 className="text-white text-[20px] font-medium mt-6">
                                            {service.title}
                                        </h4>

                                        <p className="text-white/55 text-[14px] leading-[1.7] mt-4 max-w-[240px]">
                                            {service.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Image */}
                                <div className="mt-8 rounded-[22px] overflow-hidden h-[190px]">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
