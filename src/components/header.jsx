import wordmark from "../../img/suppzone-wordmark.png";

export function Header() {
  return (
    <header className="relative z-40 flex min-h-[84px] w-full bg-[#101214]">
      {
        <div className="mx-auto flex w-full max-w-[1250px] items-center justify-between gap-2 border-b border-[#30363b] px-3 py-3 sm:gap-5 sm:px-5">

          <div className="shrink-0">
            <a href="/" className="header-brand block">
              <img src={wordmark} alt="SuppZone" width="133" height="42" />
            </a>
          </div>

          <nav className="hidden min-w-0 flex-1 xl:block">

            <ul className="flex items-center justify-center gap-6 text-base font-semibold">
              <li className="whitespace-nowrap"><a href="/" className="text-[#c6f135] no-underline transition-colors hover:text-white">Home</a></li>
              <li className="whitespace-nowrap"><a href="/shop" className="text-[#a0a5ac] no-underline transition-colors hover:text-white">Shop</a></li>
              <li className="whitespace-nowrap"><a href="/shop/vitamins" className="text-[#a0a5ac] no-underline transition-colors hover:text-white">Vitamins</a></li>
              <li className="whitespace-nowrap"><a href="/shop/supplements" className="text-[#a0a5ac] no-underline transition-colors hover:text-white">Supplements</a></li>
              <li className="whitespace-nowrap"><a href="/shop/sport-wear" className="text-[#a0a5ac] no-underline transition-colors hover:text-white">Sportswear</a></li>
              <li className="whitespace-nowrap"><a href="/shop/equipment" className="text-[#a0a5ac] no-underline transition-colors hover:text-white">Equipment</a></li>
              <li className="whitespace-nowrap"><a href="/shop/accessories" className="text-[#a0a5ac] no-underline transition-colors hover:text-white">Accessories</a></li>
            </ul>
          </nav>

          <div className="header-actions flex shrink-0 items-center gap-2">

            <a href="/wishlist" aria-label="Wishlist" className="group header-action hidden h-10 items-center gap-1 rounded-2xl border border-[#30363b] bg-[#1c2024] px-1.5 text-sm font-semibold text-white hover:border-[#c6f135] xl:inline-flex xl:h-[46px] xl:gap-2 xl:px-3.5 xl:text-base">
              <span aria-hidden="true" className="w-4 shrink-0 text-center">
                <span className="wishlist-heart-outline group-hover:hidden">♡</span>
                <span className="wishlist-heart-filled hidden text-red-500 group-hover:inline">♥</span>
              </span>
              <span id="favorite-count" className="header-accent w-[2ch] text-center tabular-nums text-[#c6f135]">0</span>
            </a>
            <a href="/cart" className="header-action inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-[#30363b] bg-[#1c2024] px-3.5 py-2 text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
              <span className="header-cart-icon">
                <span className="header-cart-original">🛒</span>
                <span aria-hidden="true" className="header-cart-green">🛒</span>
              </span>
              <span id="cart-count" className="header-accent w-[2ch] shrink-0 text-center tabular-nums font-bold text-[#c6f135]">0</span>
            </a>

            <button id="theme-toggle" type="button" aria-label="Toggle theme" className="header-action inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-2xl border border-[#30363b] bg-[#1c2024] text-base text-white hover:border-[#c6f135]">☼</button>
            <a href="/auth" className="header-action hidden h-[46px] items-center rounded-2xl border border-[#30363b] bg-[#1c2024] px-3.5 font-semibold text-white hover:border-[#c6f135] xl:inline-flex">Account</a>

            <details className="relative xl:hidden">

              <summary aria-label="Site menu" className="header-action flex h-[46px] w-[46px] shrink-0 cursor-pointer list-none items-center justify-center rounded-2xl border border-[#30363b] bg-[#1c2024] text-white">
                <span aria-hidden="true">☰</span>
              </summary>

              <nav aria-label="Mobile navigation" className="header-action absolute right-0 top-full z-50 mt-2 max-h-[65vh] w-52 overflow-y-auto rounded-xl border border-[#30363b] bg-[#1b1f21] p-2 text-sm shadow-lg">
                <a href="/" className="block rounded-lg px-3 py-2">Home</a>
                <a href="/shop" className="block rounded-lg px-3 py-2">Shop</a>
                <a href="/shop/vitamins" className="block rounded-lg px-3 py-2">Vitamins</a>
                <a href="/shop/supplements" className="block rounded-lg px-3 py-2">Supplements</a>
                <a href="/shop/sport-wear" className="block rounded-lg px-3 py-2">Sportswear</a>
                <a href="/shop/equipment" className="block rounded-lg px-3 py-2">Equipment</a>
                <a href="/shop/accessories" className="block rounded-lg px-3 py-2">Accessories</a>
                <a href="/wishlist" className="block rounded-lg px-3 py-2">Wishlist</a>
                <a href="/auth" className="block rounded-lg px-3 py-2">Account</a>
              </nav>
            </details>
          </div>
        </div>
      }
    </header>
  );
}