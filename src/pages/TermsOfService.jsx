export function TermsOfService() {
    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">


             <section>
                <h1>About SuppZone</h1>
                <p>
                    A complete destination for sports nutrition, supplements, and fitness essentials.
                </p>
                <p>
                    SuppZone is an online store for people who train. We built it as a team project,
                    and we tried to make the kind of site we'd actually want to use: clear prices,
                    clear product info, and no jumping between five different stores just to buy
                    protein and a shaker bottle.
                </p>
            </section>

            {/* تعريف بالموقع */}
            <section>
                <h2>Why we made this</h2>
                <p>
                    Most of us go to the gym, and every time we needed something it was the same
                    story. One shop had the vitamins, another had the gear, and half the time the
                    product page didn't even say what was inside. So we put everything in one place
                    and kept the pages simple.
                </p>
                <p>
                    It's still a work in progress. If something looks off or you have an idea,
                    tell us using the form at the bottom of this page.
                </p>
            </section>

            {/* الاقسام الي بالموقع */}
            <section>
                <h2>What you can find here</h2>
                <ul>
                    <section className="categories-section">
        <h2>What you can find here</h2>
        <div className="categories-grid">
            <a href="/shop" className="category-card">
                <h3>Shop all</h3>
                <p>Everything in one list</p>
            </a>
            <a href="/shop/vitamins" className="category-card">
                <h3>Vitamins</h3>
                <p>Daily basics like vitamin C, D and multivitamins</p>
            </a>
            <a href="/shop/supplements" className="category-card">
                <h3>Supplements</h3>
                <p>Protein, creatine, pre-workout and more</p>
            </a>
            <a href="/shop/sport-wear" className="category-card">
                <h3>Sportswear</h3>
                <p>Shirts, shorts and gym clothes</p>
            </a>
            <a href="/shop/equipment" className="category-card">
                <h3>Equipment</h3>
                <p>Dumbbells, bands, mats</p>
            </a>
            <a href="/shop/accessories" className="category-card">
                <h3>Accessories</h3>
                <p>Bottles, gloves, bags</p>
            </a>
        </div>
        </section>
                </ul>
            </section>

            {/* كيف بنرتب الشغل */}
            <section>
                <h2>How ordering works</h2>
                <ol>
                    <li>Pick what you want and press add to cart.</li>
                    <li>Check your cart and change quantities if you need to.</li>
                    <li>Fill in your name and address, then confirm.</li>
                    <li>Follow the order from the <strong>My orders</strong> page.</li>
                </ol>
            </section>

            {/* الأسئلة الشائعة */}
            <section id="faq">
                <h2>FAQ</h2>
                <div>
                    <details>
                        <summary>Do I need an account to order?</summary>
                        <p>Yes, an account lets us save your cart, wishlist and past orders.</p>
                    </details>
                    <details>
                        <summary>Can I save a product for later?</summary>
                        <p>Press the heart icon and it goes to your wishlist.</p>
                    </details>
                    <details>
                        <summary>What if I picked the wrong item?</summary>
                        <p>Send us a message below and we'll sort it out with you.</p>
                    </details>
                </div>
            </section>

            {/* للتواصل */}
            <section id="contact">
                <h2>Send us a message</h2>
                <form action="#" method="post">
                    <div>
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" name="name" required />
                    </div>
                    <div>
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" required />
                    </div>
                    <div>
                        <label htmlFor="message">Message</label>
                        <textarea id="message" name="message" rows="4" required></textarea>
                    </div>
                    <button type="submit">Send</button>
                </form>
            </section>

        </main>
    );
}
