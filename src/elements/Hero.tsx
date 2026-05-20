import Navbar from "../components/Navbar";

const Hero = () => {
    return (
        <section className="w-full bg-[#d9d6cf] p-1 h-screen">
            <div className="relative overflow-hidden rounded-md border border-[#c8c8c8] mx-auto h-full">
                {/* Background Image */}
                <img
                    src="/hero.png"
                    alt="Cleaning Service"
                    className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/45" />

                <Navbar />

                {/* Hero Content */}
                <div className="relative z-20 flex flex-col justify-between h-full px-10 pb-12 pt-24">
                    {/* Top Text */}
                    <div>
                        {/* Trusted */}
                        <div className="flex items-center gap-4 mb-6">
                            <p className="text-white/90 text-[13px]">
                                Trusted by 200+ businesses →
                            </p>

                            {/* Avatars */}
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map((item) => (
                                    <img
                                        key={item}
                                        src={`https://i.pravatar.cc/100?img=${
                                            item + 10
                                        }`}
                                        className="w-8 h-8 rounded-full border-2 border-white object-cover"
                                        alt=""
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Heading */}
                        <h1 className="text-white text-[88px] leading-[0.92] font-semibold tracking-[-4px] max-w-[620px]">
                            Clean space
                            <br />
                            starts here
                        </h1>

                        {/* Description */}
                        <p className="text-white/85 text-[21px] leading-[1.35] max-w-[620px] mt-10">
                            Professional cleaning services for offices, homes,
                            and commercial spaces — done right, every time.
                        </p>
                    </div>

                    {/* Bottom Right Glass Card */}
                    <div className="absolute right-10 top-30 w-110 h-100 rounded-[38px] border border-[#d8c93f] bg-black/20 backdrop-blur-xs p-10 flex flex-col justify-between">
                        <div className="space-y-5">
                            <input
                                type="text"
                                placeholder="Name"
                                className="border-b ml-2 border-yellow-300 text-yellow-300 outline-none w-full placeholder:text-yellow-300"
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                className="border-b ml-2 border-yellow-300 text-yellow-300 outline-none w-full placeholder:text-yellow-300"
                            />
                            <input
                                type="tel"
                                placeholder="Phone Number"
                                className="border-b ml-2 border-yellow-300 text-yellow-300 outline-none w-full placeholder:text-yellow-300"
                            />
                        </div>
                        <div className="mt-auto mb-8">
                            <div className="space-y-3 text-white text-[16px] font-medium">
                                <p>• 12% discount for first time user</p>
                                <p>• 24% discount for repeating clients</p>
                            </div>
                        </div>

                        {/* Button */}
                        <button className="w-full bg-[#ffe500] hover:bg-[#f3da00] transition text-black font-semibold text-[16px] py-5 rounded-full">
                            Get a Free Quote
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
