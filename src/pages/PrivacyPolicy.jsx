export function PrivacyPolicy() {
    return (
        <main className="privacy-page mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">

            <section className="flex flex-col gap-2">
                <p className="clarification text-xs font-extrabold tracking-[2px] text-[#c6f135]">
                    STORE INFORMATION
                </p>

                <h1 className="mb-2 font-sans text-4xl font-black tracking-tight">
                    Privacy policy
                </h1>

                <p className="text-sm leading-relaxed text-[#a0a5ac]">
                    What SuppZone stores in this browser and how you can manage it.
                </p>
            </section>

            <section className="w-full max-w-[760px] rounded-2xl border border-[#30363b] bg-[#1c2024] p-5">

                <section className="space-y-2">
                    <h2 className="text-base font-bold text-white">
                        Data stored on this device
                    </h2>
                    

                    <p className="text-[13px] leading-relaxed text-[#a0a5ac]">
                        This version uses browser storage for shopping preferences,
                        cart and wishlist items, local profiles, checkout details,
                        saved orders, and support drafts. Details entered in a form
                        remain on this device.
                    </p>
                </section>

                <hr className="my-4 border-0 border-t border-[#30363b]" />

                <section className="space-y-2">
                    <h2 className="text-base font-bold text-white">
                        Local profiles
                    </h2>

                    <p className="text-[13px] leading-relaxed text-[#a0a5ac]">
                        When you register, this browser stores your profile details
                        and a derived password hash. The password itself is not
                        stored. Sign-in grants access to that profile in your
                        current browser tab. Use a password unique to this profile.
                    </p>
                </section>

                <hr className="my-4 border-0 border-t border-[#30363b]" />

                <section className="space-y-2">
                    <h2 className="text-base font-bold text-white">
                        Checkout and support
                    </h2>

                    <p className="text-[13px] leading-relaxed text-[#a0a5ac]">
                        This version has no connected card processor or support
                        inbox. Order and support records remain available locally
                        in the current browser.
                    </p>
                </section>

                <hr className="my-4 border-0 border-t border-[#30363b]" />

                <section className="space-y-2">
                    <h2 className="text-base font-bold text-white">
                        Manage stored data
                    </h2>

                    <p className="text-[13px] leading-relaxed text-[#a0a5ac]">
                        Sign out from{" "}
                        <a href="/profile" className="clarification font-bold text-[#c6f135]">
                            My profile
                        </a>
                        {", clear your support draft on the "}
                        <a href="/contact-us" className="clarification font-bold text-[#c6f135]">
                            Contact page
                        </a>
                        {", or clear this site's data in your browser settings to remove all local records."}
                    </p>
                </section>

            </section>

        </main>
    );
}