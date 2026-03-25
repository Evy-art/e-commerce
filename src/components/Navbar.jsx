const Navbar = () => {
    return (
        <div className="bg-black text-white flex justify-between py-4 px-16">
            
            <div className="flex gap-5 items-center">
                <span className="text-lg font-medium cursor-pointer">ShopEase</span>
                <span className="text-sm cursor-pointer hover:underline">Shop</span>
                <span className="text-sm cursor-pointer hover:underline">Best Sellers</span>
                <span className="text-sm cursor-pointer hover:underline">Deals</span>
            </div>

            <div className="md:flex items-center justify-center gap-5 hidden">
            
                <div className="flex items-center gap-2 cursor-pointer">
                    <img 
                        src="/assets/cart-icon.svg" 
                        alt="cart-icon" 
                        className="w-5 h-5"
                    />
                    <span className="text-sm">Cart</span>
                </div>

                <span className="cursor-pointer hover:underline text-sm">Help</span>
                <span className="cursor-pointer hover:underline text-sm">Login</span>
                <span className="bg-white text-black py-2 px-3 rounded-full cursor-pointer">Sign up</span>
            </div>

        </div>
    );
};

export default Navbar;