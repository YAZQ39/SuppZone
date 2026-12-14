
export function TermsOfService() {
    return (

        <main className="terms-page mx-auto flex w-full max-w-[1250px] flex-col gap-8 px-4 py-10 md:px-5 font-[Inter]">

            <section className="flex flex-col gap-2">

                <p className="text-xs font-extrabold tracking-[2px] text-[#c6f135]">
                    STORE INFORMATION
                </p>

                <h1 className="mb-2 font-sans text-4xl font-black tracking-tight text-white">
                    Terms of service
                </h1>

                <p className="text-sm leading-relaxed text-[#a0a5ac]">
                    How the catalog, checkout, and order records work in this copy of SuppZone.
                </p>

            </section>



            <section className="w-full max-w-[770px] rounded-2xl border border-[#30363b] bg-[#1c2024] p-5">

                <section className="space-y-2">

                    <h2 className="text-xl font-bold text-white">
                        Products and prices
                    </h2>

                    <p className="text-[13px] leading-relaxed text-[#a0a5ac]">
                        Product prices are shown in Israeli new shekels (₪).
                        Review the product details and your checkout total
                        before saving an order.
                    </p>

                </section>


                <hr className="my-5 border-0 border-t border-[#30363b]" />

                <section className="space-y-2">

                    <h2 className="text-xl font-bold text-white">
                        Checkout and order records
                    </h2>

                    <p className="text-[13px] leading-relaxed text-[#a0a5ac]">
                        This version stores orders in the current browser.
                        Confirming a checkout creates a local order record.
                        The copy is not connected to a fulfillment or card
                        payment service.
                    </p>

                </section>


                <hr className="my-5 border-0 border-t border-[#30363b]" />


    
                <section className="space-y-2">

                    <h2 className="text-xl font-bold text-white">
                        Technical requirements
                    </h2>

                    <p className="text-[13px] leading-relaxed text-[#a0a5ac]">
                        JavaScript and browser storage power the cart,
                        wishlist, and local accounts. Clearing the site's
                        browser data removes those records.
                    </p>

                </section>


                <hr className="my-5 border-0 border-t border-[#30363b]" />

                <section className="space-y-2">

                    <h2 className="text-xl font-bold text-white">
                        Help and privacy
                    </h2>

                    <p className="text-[13px] leading-relaxed text-[#a0a5ac]">

                        Read the{" "}

                        <a
                            href="/privacypolicy"
                            className="clarification font-bold text-[#c6f135] underline"
                        >
                            privacy policy
                        </a>

                        { " for details about stored data, or visit " }

                        <a
                            href="/contact-us"
                            className="clarification font-bold text-[#c6f135] underline"
                        >
                            support
                        </a>

                        {" for help finding your order."}

                    </p>

                </section>


            </section>

        </main>

    );
}
