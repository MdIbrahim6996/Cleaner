const faqs = [
    {
        question: "What types of spaces do you clean?",
        answer: "We offer cleaning for homes, offices, retail spaces, and even post-renovation sites. Custom packages available based on your needs.",
    },
    {
        question: "Are your cleaning products eco-friendly?",
        answer: "Yes. We use safe, eco-conscious products that are effective while remaining family and pet friendly.",
    },
    {
        question: "How do I book a cleaning session?",
        answer: "You can easily schedule a cleaning online, by phone, or through a quick consultation call.",
    },
    {
        question: "Do I need to be home during the service?",
        answer: "Not necessarily. Many clients provide secure access instructions ahead of time.",
    },
    {
        question: "What if I'm not satisfied with the service?",
        answer: "If anything isn’t perfect, we’ll return and make it right as quickly as possible.",
    },
];

const FaqFooterSection = () => {
    return (
        <>
            {/* ================= CTA IMAGE SECTION ================= */}
            <section className="bg-[#e3e0da] px-8 pt-10">
                <div className="max-w-[1280px] mx-auto">
                    <div className="relative overflow-hidden rounded-xl h-[620px]">
                        {/* Background Image */}
                        <img
                            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1400&auto=format&fit=crop"
                            alt="Cleaning"
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        {/* Dark Overlay */}
                        <div className="absolute inset-0 bg-black/45" />

                        {/* Content */}
                        <div className="relative z-10 h-full flex items-center px-16">
                            <div className="max-w-[520px]">
                                <h2 className="text-white text-[82px] leading-[0.92] tracking-[-4px] font-semibold">
                                    Let’s make
                                    <br />
                                    your space
                                    <br />
                                    feel like new
                                </h2>

                                <p className="text-white/75 text-[18px] leading-[1.8] mt-10 max-w-[420px]">
                                    One-time refresh or a long-term cleaning
                                    partner, our team is ready to show you what
                                    reliable, caring service feels like.
                                </p>

                                <p className="text-white/55 text-[15px] leading-[1.8] mt-8 max-w-[360px]">
                                    We’re not just here to clean, we’re here to
                                    earn your trust.
                                </p>
                            </div>
                        </div>

                        {/* Floating CTA Card */}
                        <div className="absolute bottom-10 right-10 bg-[#f5e500] rounded-[28px] w-[360px] p-8">
                            <p className="text-[15px] leading-[1.6] text-black">
                                Book your first clean and experience what “truly
                                fresh” feels like
                            </p>

                            <div className="flex items-end justify-between mt-12">
                                <div>
                                    <h3 className="text-[54px] font-heading leading-none tracking-[-2px] font-semibold">
                                        12%
                                    </h3>

                                    <p className="text-[15px] text-black/70 mt-2">
                                        Off for first visit
                                    </p>
                                </div>

                                <button className="bg-[#041b4a] text-white rounded-full px-8 py-4 text-[14px] font-medium">
                                    Book a call
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= FAQ SECTION ================= */}
            <section className="bg-[#e3e0da] py-12">
                <div className="max-w-[1280px mx-auto">
                    <div className="grid lg:grid-cols-[1fr_620px] overflow-hidden">
                        {/* Left Image */}
                        <div className="h-[720px bg-black">
                            <img
                                src="/hero.png"
                                alt="FAQ"
                                className="w-full h-full object-cover opacity-30"
                            />
                        </div>

                        {/* Right FAQ */}
                        <div className="bg-[#041b4a] p-14 flex flex-col justify-center">
                            <h2 className="text-white text-[58px] leading-[1] tracking-[-2px] font-semibold mb-14">
                                All you need to know
                            </h2>

                            <div className="space-y-5">
                                {faqs.map((faq, index) => (
                                    <div
                                        key={index}
                                        className="border-b border-white/10 pb-6"
                                    >
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-white text-[18px] font-medium">
                                                {faq.question}
                                            </h3>

                                            <span className="text-white/60 text-xl">
                                                +
                                            </span>
                                        </div>

                                        {index === 0 && (
                                            <p className="text-white/60 text-[15px] leading-[1.8] mt-6 pr-6">
                                                {faq.answer}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= FOOTER ================= */}
            <footer className="bg-[#041b4a] overflow-hidden relative px-8 pt-20 pb-10">
                <div className="max-w-[1280px] mx-auto relative z-10">
                    {/* Top */}
                    <div className="grid lg:grid-cols-2 gap-20 pb-23">
                        {/* Newsletter */}
                        <div>
                            <h3 className="text-white text-[36px] leading-[1.2] tracking-[-1px] font-semibold max-w-[420px]">
                                Subscribe to our newsletter to get seasonal
                                cleaning tips, exclusive offers & more
                            </h3>

                          
                        </div>

                        {/* Contact */}
                        <div className="lg:ml-auto">
                            <p className="text-white/50 text-[14px] mb-8">
                                Follow us
                            </p>

                            <div className="space-y-4">
                                <p className="text-white text-[18px]">
                                    mail@cleaning.com
                                </p>

                                <p className="text-white text-[18px]">
                                    +91 01234 56789
                                </p>
                            </div>

                            {/* Socials */}
                            <div className="flex gap-4 mt-10">
                                {["f", "x", "i", "o"].map((item, index) => (
                                    <div
                                        key={index}
                                        className="w-11 h-11 rounded-full bg-[#f5e500] flex items-center justify-center text-black font-semibold"
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom Links */}
                    <div className="flex flex-col md:flex-row items-center justify-between mt-28 relative z-20">
                        <p className="text-white/50 text-[14px]">
                            Privacy Policy
                        </p>

                        <p className="text-white/50 text-[14px]">
                            Terms & Conditions
                        </p>
                    </div>
                </div>

                {/* Huge Background Text */}
                <div className="absolute bottom-[-80px] left-0 right-0 text-center pointer-events-none select-none">
                    <h1 className="text-[#f5e500] text-[310px] leading-none font-semibold tracking-[-12px] opacity-100">
                        Cleaning
                    </h1>
                </div>
            </footer>
        </>
    );
};

export default FaqFooterSection;
