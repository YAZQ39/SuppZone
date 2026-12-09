export function Header() {
  return `
    <header class="relative z-40 flex min-h-[84px] w-full bg-[#101214]">

      <div class="mx-auto flex w-full max-w-[1250px] items-center justify-between gap-5 border-b border-[#30363b] px-5 py-3">

        <div class="shrink-0 text-[28px] font-black tracking-tight text-white">
            <a href="index.html" class="header-brand text-white no-underline">Supp<span class="header-accent text-[#c6f135]">Zone</span></a>
        </div>

        <nav class="hidden min-w-0 flex-1 md:block">

          <ul class="flex items-center justify-center gap-6 text-base font-semibold">
            <li class="whitespace-nowrap"><a href="index.html" class="text-[#c6f135] no-underline transition-colors hover:text-white">Home</a></li>
            <li class="whitespace-nowrap"><a href="shop.html" class="text-[#a0a5ac] no-underline transition-colors hover:text-white">Shop</a></li>
            <li class="whitespace-nowrap"><a href="vitamins.html" class="text-[#a0a5ac] no-underline transition-colors hover:text-white">Vitamins</a></li>
            <li class="whitespace-nowrap"><a href="supplements.html" class="text-[#a0a5ac] no-underline transition-colors hover:text-white">Supplements</a></li>
            <li class="whitespace-nowrap"><a href="sportswear.html" class="text-[#a0a5ac] no-underline transition-colors hover:text-white">Sportswear</a></li>
            <li class="whitespace-nowrap"><a href="equipment.html" class="text-[#a0a5ac] no-underline transition-colors hover:text-white">Equipment</a></li>
            <li class="whitespace-nowrap"><a href="accessories.html" class="text-[#a0a5ac] no-underline transition-colors hover:text-white">Accessories</a></li>
          </ul>

        </nav>

      <div class="flex shrink-0 items-center gap-2">
      
        <a href="wishlist.html" aria-label="Wishlist" class="group header-action hidden h-10 items-center gap-1 rounded-2xl border border-[#30363b] bg-[#1c2024] px-1.5 text-sm font-semibold text-white hover:border-[#c6f135] xl:inline-flex xl:h-[46px] xl:gap-2 xl:px-3.5 xl:text-base">
          <span aria-hidden="true" class="w-4 shrink-0 text-center">
          <span class="wishlist-heart-outline group-hover:hidden">♡</span>
          <span class="wishlist-heart-filled hidden text-red-500 group-hover:inline">♥</span>
          </span>
          <span id="favorite-count" class="header-accent w-[2ch] text-center tabular-nums text-[#c6f135]">0</span>
        </a>
        <a href="cart.html" class="header-action inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-[#30363b] bg-[#1c2024] px-3.5 py-2 text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">🛒 <span id="cart-count" class="header-accent w-[2ch] shrink-0 text-center tabular-nums font-bold text-[#c6f135]">0</span></a>
        
        <button id="theme-toggle" type="button" aria-label="Toggle theme" class="header-action inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-2xl border border-[#30363b] bg-[#1c2024] text-base text-white hover:border-[#c6f135]">☼</button>
        <a href="auth.html" class="header-action hidden h-[46px] items-center rounded-2xl border border-[#30363b] bg-[#1c2024] px-3.5 font-semibold text-white hover:border-[#c6f135] xl:inline-flex">Account</a>

        <details class="relative xl:hidden">
            <summary aria-label="Site menu" class="header-action flex h-[46px] w-[46px] shrink-0 cursor-pointer list-none items-center justify-center rounded-2xl border border-[#30363b] bg-[#1c2024] text-white">
              <span aria-hidden="true">☰</span>
            </summary>

            <nav aria-label="Mobile navigation" class="header-action absolute right-0 top-full z-50 mt-2 max-h-[65vh] w-52 overflow-y-auto rounded-xl border border-[#30363b] bg-[#1b1f21] p-2 text-sm shadow-lg">
              <a href="index.html" class="block rounded-lg px-3 py-2">Home</a>
              <a href="shop.html" class="block rounded-lg px-3 py-2">Shop</a>
              <a href="vitamins.html" class="block rounded-lg px-3 py-2">Vitamins</a>
              <a href="supplements.html" class="block rounded-lg px-3 py-2">Supplements</a>
              <a href="sportswear.html" class="block rounded-lg px-3 py-2">Sportswear</a>
              <a href="equipment.html" class="block rounded-lg px-3 py-2">Equipment</a>
              <a href="accessories.html" class="block rounded-lg px-3 py-2">Accessories</a>
              <a href="wishlist.html" class="block rounded-lg px-3 py-2">Wishlist</a>
              <a href="auth.html" class="block rounded-lg px-3 py-2">Account</a>
            </nav>
          </details>

      </div>

      </div>
    </header>
  `;
}