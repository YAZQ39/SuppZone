export function About() {
    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">

            <section className="max-w-3xl mb-14">

                <h1 className="text-4xl font-bold mb-6">
                    About SuppZone
                </h1>

                <p className="text-gray-400 leading-relaxed mb-6">
                    A complete destination for sports nutrition, supplements,
                    and fitness essentials.
                </p>

                <p className="text-gray-400 leading-relaxed">
                    SuppZone is an online store for people who train.
                    We built it as a team project, and we tried to make
                    the kind of site we'd actually want to use: clear prices,
                    clear product info, and no jumping between five different
                    stores just to buy protein and a shaker bottle.
                </p>

            </section>

            <section className="max-w-3xl mb-14">

                <h2 className="text-3xl font-bold mb-6">
                    Why we made this
                </h2>

                <p className="text-gray-400 leading-relaxed mb-6">
                    Most of us go to the gym, and every time we needed
                    something it was the same story. One shop had the
                    vitamins, another had the gear, and half the time
                    the product page didn't even say what was inside.
                    So we put everything in one place and kept the
                    pages simple.
                </p>

                <p className="text-gray-400 leading-relaxed">
                    It's still a work in progress. If something looks off
                    or you have an idea, tell us using the form at the
                    bottom of this page.
                </p>

            </section>

            <section className="mb-14">

                <h2 className="text-3xl font-bold mb-6">
                    What you can find here
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                    <a href="/shop"
                       className="block bg-[#15181c] border border-white/10 rounded-xl p-5 hover:border-[#b9f227]">

                        <h3 className="text-lg font-bold mb-2">
                            Shop all
                        </h3>

                        <p className="text-gray-400 text-sm">
                            Everything in one list
                        </p>

                    </a>

                    <a href="/shop/vitamins"
                       className="block bg-[#15181c] border border-white/10 rounded-xl p-5 hover:border-[#b9f227]">

                        <h3 className="text-lg font-bold mb-2">
                            Vitamins
                        </h3>

                        <p className="text-gray-400 text-sm">
                            Daily basics like vitamin C, D and multivitamins
                        </p>

                    </a>

                    <a href="/shop/supplements"
                       className="block bg-[#15181c] border border-white/10 rounded-xl p-5 hover:border-[#b9f227]">

                        <h3 className="text-lg font-bold mb-2">
                            Supplements
                        </h3>

                        <p className="text-gray-400 text-sm">
                            Protein, creatine, pre-workout and more
                        </p>

                    </a>

                    <a href="/shop/sport-wear"
                       className="block bg-[#15181c] border border-white/10 rounded-xl p-5 hover:border-[#b9f227]">

                        <h3 className="text-lg font-bold mb-2">
                            Sportswear
                        </h3>

                        <p className="text-gray-400 text-sm">
                            Shirts, shorts and gym clothes
                        </p>

                    </a>

                    <a href="/shop/equipment"
                       className="block bg-[#15181c] border border-white/10 rounded-xl p-5 hover:border-[#b9f227]">

                        <h3 className="text-lg font-bold mb-2">
                            Equipment
                        </h3>

                        <p className="text-gray-400 text-sm">
                            Dumbbells, bands, mats
                        </p>

                    </a>

                    <a href="/shop/accessories"
                       className="block bg-[#15181c] border border-white/10 rounded-xl p-5 hover:border-[#b9f227]">

                        <h3 className="text-lg font-bold mb-2">
                            Accessories
                        </h3>

                        <p className="text-gray-400 text-sm">
                            Bottles, gloves, bags
                        </p>

                    </a>

                </div>

            </section>

            <section className="max-w-3xl mb-14">

                <h2 className="text-3xl font-bold mb-6">
                    How ordering works
                </h2>

                <ol className="list-decimal list-inside text-gray-400 leading-relaxed">

                    <li className="mb-3">
                        Pick what you want and press add to cart.
                    </li>

                    <li className="mb-3">
                        Check your cart and change quantities if you need to.
                    </li>

                    <li className="mb-3">
                        Fill in your name and address, then confirm.
                    </li>

                    <li>
                        Follow the order from the
                        <strong className="text-white">My orders</strong>
                        page.
                    </li>

                </ol>

            </section>

            <section id="faq" className="max-w-3xl mb-14">

                <h2 className="text-3xl font-bold mb-6">
                    FAQ
                </h2>

                <div className="bg-[#15181c] border border-white/10 rounded-xl">

                    <details className="p-4 border-b border-white/10">

                        <summary className="font-semibold cursor-pointer">
                            Do I need an account to order?
                        </summary>

                        <p className="text-gray-400 mt-3">
                            Yes, an account lets us save your cart,
                            wishlist and past orders.
                        </p>

                    </details>

                    <details className="p-4 border-b border-white/10">

                        <summary className="font-semibold cursor-pointer">
                            Can I save a product for later?
                        </summary>

                        <p className="text-gray-400 mt-3">
                            Press the heart icon and it goes to your wishlist.
                        </p>

                    </details>

                    <details className="p-4">

                        <summary className="font-semibold cursor-pointer">
                            What if I picked the wrong item?
                        </summary>

                        <p className="text-gray-400 mt-3">
                            Send us a message below and we'll sort it out with you.
                        </p>

                    </details>

                </div>

            </section>

            <section id="contact" className="max-w-xl mb-14">

                <h2 className="text-3xl font-bold mb-6">
                    Send us a message
                </h2>

                <form action="#" method="post" className="flex flex-col gap-4">

                    <div className="flex flex-col gap-2">

                        <label htmlFor="name" className="text-sm text-gray-300">
                            Name
                        </label>

                        <input type="text" id="name" name="name" required
                               className="bg-[#15181c] border border-white/15 rounded-lg p-3 focus:outline-none focus:border-[#b9f227]" />

                    </div>

                    <div className="flex flex-col gap-2">

                        <label htmlFor="email" className="text-sm text-gray-300">
                            Email
                        </label>

                        <input type="email" id="email" name="email" required className="bg-[#15181c] border border-white/15 rounded-lg p-3 focus:outline-none focus:border-[#b9f227]" />

                    </div>

                    <div className="flex flex-col gap-2">

                        <label htmlFor="message" className="text-sm text-gray-300">
                            Message
                        </label>

                        <textarea id="message" name="message" rows="4" required
                                  className="bg-[#15181c] border border-white/15 rounded-lg p-3 focus:outline-none focus:border-[#b9f227]"></textarea>

                    </div>

                    <button type="submit"
                            className="self-start bg-[#b9f227] text-black font-bold rounded-lg px-6 py-2 hover:brightness-110">
                        Send
                    </button>

                </form>

            </section>

        </main>
    );
}
