export function Footer() {
  return (
    <footer className="bg-[#15191d]">
    
      <div aria-hidden="true" className="footer-line mx-auto h-px w-full max-w-[1250px] bg-[#30363b]"></div>

      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-6 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-10 lg:px-0 lg:pt-15 lg:pb-10">
          
        <div className="text-sm text-[#a0a5ac]">
          
          <a href="/" className="text-sm font-black tracking-tight text-white no-underline"><span className="footer-brand text-white">Supp</span><span className="text-[#c6f135]">Zone</span></a>
          <p className="mt-3 max-w-xl leading-6">A complete destination for sports nutrition, supplements, and fitness essentials.</p>
        
        </div>

        <div className="flex flex-col items-start gap-2 text-sm text-[#a0a5ac]">
            
          <h4 className="font-semibold text-white">Explore</h4>
          <a href="/shop" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">Shop all</a>
          <a href="/shop/vitamins" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">Vitamins</a>
          <a href="/shop/supplements" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">Supplements</a>
          <a href="/shop/sport-wear" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">Sportswear</a>
          <a href="/shop/equipment" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">Equipment</a>
          <a href="/shop/accessories" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">Accessories</a>
          
        </div>

        <div className="flex flex-col items-start gap-2 text-sm text-[#a0a5ac]">
          <h4 className="font-semibold text-white">Your account</h4>
          <a href="/wishlist" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">Wishlist</a>
          <a href="/cart" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">Shopping cart</a>
          <a href="/order-history" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">My orders</a>
          <a href="/profile" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">My profile</a>
        </div>

        <div className="flex flex-col items-start gap-2 text-sm text-[#a0a5ac]">
          <h4 className="font-semibold text-white">SuppZone</h4>
          <a href="/about" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">About &amp; FAQ</a>
          <a href="/contact-us" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">Contact</a>
          <a href="/privacy-policy" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">Privacy policy</a>
          <a href="/terms-of-service" className="text-[#a0a5ac] no-underline transition-colors hover:text-[#c6f135]">Terms</a>
          <p className="mt-0">&copy; 2026 SuppZone.</p>
        </div>  

      </div>
    </footer>
  );
}