export function About() {
    return (
      <main className="about-page mx-auto grid w-full max-w-[1250px] grid-cols-1 gap-6 px-4 py-10 md:px-5 lg:grid-cols-12 font-[Inter,system-ui,sans-serif] font-[Inter]">
        <section className="rounded-xl border border-[#30373a] bg-gradient-to-br from-[#27302a] via-[#1b1f21] to-[#1b1f21] p-6 sm:p-8 lg:col-span-7">
          <h1 className="mb-3 font-sans text-3xl font-black tracking-tight text-white sm:text-4xl">
            About <span className="about-highlight">Supp<span><spam className=" text-[#c6f135]">Zone</spam></span></span>
          </h1>

          <p className="mb-4 text-base font-medium leading-relaxed text-gray-200 sm:text-lg">
            A complete destination for sports nutrition, supplements, and
            fitness essentials.
          </p>

          <p className="text-sm leading-6 text-gray-400">
            SuppZone is an online store for people who train. We built it as a
            team project, and we tried to make the kind of site we'd actually
            want to use: clear prices, clear product info, and no jumping
            between five different stores just to buy protein and a shaker
            bottle.
          </p>
        </section>

        <section className="rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6 lg:col-span-5">
          <h2 className="mb-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
            Why we made this
          </h2>

          <p className="mb-3 text-sm leading-6 text-gray-400">
            Most of us go to the gym, and every time we needed something it was
            the same story. One shop had the vitamins, another had the gear, and
            half the time the product page didn't even say what was inside. So
            we put everything in one place and kept the pages simple.
          </p>

          <p className="text-sm leading-6 text-gray-400">
            It's still a work in progress. If something looks off or you have an
            idea, tell us using the form at the bottom of this page.
          </p>
        </section>

        <section className="rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6 lg:col-span-12">
          <h2 className="mb-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
            What you can find here
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <a
              href="/shop"
              className="group block rounded-lg border border-[#30373a] bg-[#15191d] p-4 transition hover:border-[#c5f52b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c5f52b]"
            >
              <h3 className="mb-1 text-base font-bold text-white transition group-hover:text-[#c5f52b]">
                Shop all
              </h3>

              <p className="text-sm leading-6 text-gray-400">
                Everything in one list
              </p>
            </a>

            <a
              href="/shop/vitamins"
              className="group block rounded-lg border border-[#30373a] bg-[#15191d] p-4 transition hover:border-[#c5f52b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c5f52b]"
            >
              <h3 className="mb-1 text-base font-bold text-white transition group-hover:text-[#c5f52b]">
                Vitamins
              </h3>

              <p className="text-sm leading-6 text-gray-400">
                Daily basics like vitamin C, D and multivitamins
              </p>
            </a>

            <a
              href="/shop/supplements"
              className="group block rounded-lg border border-[#30373a] bg-[#15191d] p-4 transition hover:border-[#c5f52b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c5f52b]"
            >
              <h3 className="mb-1 text-base font-bold text-white transition group-hover:text-[#c5f52b]">
                Supplements
              </h3>

              <p className="text-sm leading-6 text-gray-400">
                Protein, creatine, pre-workout and more
              </p>
            </a>

            <a
              href="/shop/sport-wear"
              className="group block rounded-lg border border-[#30373a] bg-[#15191d] p-4 transition hover:border-[#c5f52b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c5f52b]"
            >
              <h3 className="mb-1 text-base font-bold text-white transition group-hover:text-[#c5f52b]">
                Sportswear
              </h3>

              <p className="text-sm leading-6 text-gray-400">
                Shirts, shorts and gym clothes
              </p>
            </a>

            <a
              href="/shop/equipment"
              className="group block rounded-lg border border-[#30373a] bg-[#15191d] p-4 transition hover:border-[#c5f52b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c5f52b]"
            >
              <h3 className="mb-1 text-base font-bold text-white transition group-hover:text-[#c5f52b]">
                Equipment
              </h3>

              <p className="text-sm leading-6 text-gray-400">
                Dumbbells, bands, mats
              </p>
            </a>

            <a
              href="/shop/accessories"
              className="group block rounded-lg border border-[#30373a] bg-[#15191d] p-4 transition hover:border-[#c5f52b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c5f52b]"
            >
              <h3 className="mb-1 text-base font-bold text-white transition group-hover:text-[#c5f52b]">
                Accessories
              </h3>

              <p className="text-sm leading-6 text-gray-400">
                Bottles, gloves, bags
              </p>
            </a>
          </div>
        </section>

        <section className="rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6 lg:col-span-12">
          <h2 className="mb-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
            How ordering works
          </h2>

          <ol role="list" className="grid list-none gap-3 text-sm leading-6 text-gray-400 sm:grid-cols-2 lg:grid-cols-4">
           <li className="rounded-lg border border-[#30373a] bg-[#15191d] px-4 py-3">
              <span aria-hidden="true" className="clarification mr-1 font-bold text-[#c5f52b]">1.</span>
              Pick what you want and press add to cart.
            </li>

            <li className="rounded-lg border border-[#30373a] bg-[#15191d] px-4 py-3">
              <span aria-hidden="true" className="clarification mr-1 font-bold text-[#c5f52b]">2.</span>
              Check your cart and change quantities if you need to.
            </li>

            <li className="rounded-lg border border-[#30373a] bg-[#15191d] px-4 py-3">
              <span aria-hidden="true" className="clarification mr-1 font-bold text-[#c5f52b]">3.</span>
              Fill in your name and address, then confirm.
            </li>

            <li className="rounded-lg border border-[#30373a] bg-[#15191d] px-4 py-3">
              <span aria-hidden="true" className="clarification mr-1 font-bold text-[#c5f52b]">4.</span>
              Follow the order from the
              <a href="/order-history" className="mx-1 inline-block whitespace-nowrap font-bold text-white hover:text-[#c6f135] hover:underline">
                My orders
              </a>
              page.
            </li>
          </ol>
        </section>

        <section
          id="faq"
          className="rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6 scroll-mt-6 lg:col-span-7 lg:self-stretch"
        >
          <h2 className="mb-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
            FAQ
          </h2>

          <div className="space-y-2">
            <details className="group rounded-lg border border-[#30373a] bg-[#15191d] p-4 transition open:border-[#59652b]">
              <summary className="cursor-pointer rounded font-semibold text-white transition marker:text-[#c5f52b] hover:text-[#c5f52b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c5f52b] group-open:hover:text-white">
                Do I need an account to order?
              </summary>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Yes, an account lets us save your cart, wishlist and past
                orders.
              </p>
            </details>

            <details className="group rounded-lg border border-[#30373a] bg-[#15191d] p-4 transition open:border-[#59652b]">
              <summary className="cursor-pointer rounded font-semibold text-white transition marker:text-[#c5f52b] hover:text-[#c5f52b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c5f52b] group-open:text-white">
                Can I save a product for later?
              </summary>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Press the heart icon and it goes to your wishlist.
              </p>
            </details>

            <details className="group rounded-lg border border-[#30373a] bg-[#15191d] p-4 transition open:border-[#59652b]">
              <summary className="cursor-pointer rounded font-semibold text-white transition marker:text-[#c5f52b] hover:text-[#c5f52b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c5f52b] group-open:hover:text-white">
                What if I picked the wrong item?
              </summary>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Send us a message below and we'll sort it out with you.
              </p>
            </details>

            <details className="group rounded-lg border border-[#30373a] bg-[#15191d] p-4 transition open:border-[#59652b]">
              <summary className="cursor-pointer rounded font-semibold text-white transition marker:text-[#c5f52b] hover:text-[#c5f52b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c5f52b] group-open:hover:text-white">
                How can I change the quantity of an item?
              </summary>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Open your cart and use the plus and minus buttons next to the
                product.
              </p>
            </details>
          </div>
        </section>

        <section
          id="contact"
          className="rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6 scroll-mt-6 lg:col-span-5 lg:self-start"
        >
          <h2 className="mb-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
            Send us a message
          </h2>

          <form action="#" method="post" className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm text-gray-300">
                Name
              </label>

              <input
                type="text"
                id="name"
                name="name"
                required
                className="rounded-lg border border-[#363d40] bg-[#101213] px-3 py-2.5 text-sm text-white transition focus:border-[#c5f52b] focus:outline-none focus:ring-1 focus:ring-[#c5f52b]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm text-gray-300">
                Email
              </label>

              <input
                type="email"
                id="email"
                name="email"
                required
                className="rounded-lg border border-[#363d40] bg-[#101213] px-3 py-2.5 text-sm text-white transition focus:border-[#c5f52b] focus:outline-none focus:ring-1 focus:ring-[#c5f52b]"
              />
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label htmlFor="message" className="text-sm text-gray-300">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows="4"
                required
                className="resize-y rounded-lg border border-[#363d40] bg-[#101213] px-3 py-2.5 text-sm text-white transition focus:border-[#c5f52b] focus:outline-none focus:ring-1 focus:ring-[#c5f52b]"
              ></textarea>
            </div>

            <button
              type="submit"
              className="justify-self-start rounded-lg bg-[#c5f52b] px-6 py-2.5 text-sm font-bold text-[#101213] transition hover:bg-[#d4ff45] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c5f52b]"
            >
              Send
            </button>
          </form>
        </section>
      </main>
    );
}