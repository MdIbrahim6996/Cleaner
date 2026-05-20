
const Navbar = () => {
    return (
        <div className="relative z-20 flex items-center justify-between px-10 pt-8">
            {/* Logo */}
            <div className="text-[#ffe500] text-[32px] leading-[0.85] font-semibold tracking-tight">
                <p>Clea</p>
                <p>ning</p>
            </div>

            {/* Nav Links */}
            <div className="flex items-center gap-10 text-white text-[13px] font-medium font font-heading">
                <a href="#">About</a>
                <a href="#">Services</a>
                <a href="#">Pricing</a>
            </div>

            {/* CTA */}
            <button className="bg-white text-black text-[13px] font-medium px-7 py-3 rounded-full hover:bg-neutral-200 transition">
                Contact Us
            </button>
        </div>
    );
};

export default Navbar;
