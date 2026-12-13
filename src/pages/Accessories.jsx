import { CatalogFilterBox } from "../components/CatalogFilterBox.jsx";

export function Accessories() {
    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-6 px-4 py-10 md:px-5 font-[Inter]" id="app">

          <section>

            <p>STORE</p>

            <h1>Accessories</h1>

            <p>Browse the Accessories collection.</p>
          </section>

          <section>

            <form role="search">
              <CatalogFilterBox searchId="accessories-search" searchName="search" placeholder="Search products or brands">
                
                <label className="catalog-filter-label">
                  Brand
                  <select name="brand">
                    <option>All brands</option>
                    <option>SUPPZONE</option>
                    <option>NIKE</option>
                    <option>EVERLAST</option>
                    <option>HYDRO FLASK</option>
                  </select>
                </label>

                <label className="catalog-filter-label">
                  Sort by
                  <select name="sort">
                    <option>Featured order</option>
                    <option>Price: low to high</option>
                    <option>Price: high to low</option>
                    <option>Highest rated</option>
                  </select>
                </label>
              </CatalogFilterBox>
            </form>
          </section>

          <section className="space-y-6">
            <div className="space-y-2">
              <p className="flex flex-wrap gap-x-2">
                Showing a curated demo catalog
                <span>4 products</span>
              </p>
              <h2>Products</h2>
            </div>

            <article>

              <img src="/img/the-full-skincare-setskincare-sets-1240537.webp" alt="Skincare Products" width="180" />

              <button type="button">♡</button>

              <p>SUPPZONE</p>

              <h3>Skincare Products</h3>

              <p>
                ★★★★★
                <strong>4.8</strong>
                <small>(101)</small>
              </p>

              <p>Accessories</p>

              <p><strong>₪35</strong></p>

              <button type="button">🛒 Add to Cart</button>

              <button type="button" data-product-action="compare" aria-label="Compare product">⇄</button>
            </article>

            <article>

              <img src="/img/GUEST_5beaff22-882d-4d15-be5b-85123ce3fecc.avif" alt="Sports Backpack" width="180" />

              <button type="button">♡</button>

              <p>NIKE</p>

              <h3>Sports Backpack</h3>

              <p>
                ★★★★★
                <strong>4.6</strong>
                <small>(28)</small>
              </p>

              <p>Accessories</p>

              <p><strong>₪149</strong></p>

              <button type="button">🛒 Add to Cart</button>

              <button type="button" data-product-action="compare" aria-label="Compare product">⇄</button>
            </article>

            <article>

              <img src="/img/67b50e20_49b8_49ad_8802_5f1e12b7892c.webp" alt="Sportswear Shirt" width="180" />

              <button type="button">♡</button>

              <p>EVERLAST</p>

              <h3>Sportswear Shirt</h3>

              <p>
                ★★★★☆
                <strong>4.3</strong>
                <small>(17)</small>
              </p>

              <p>Accessories</p>

              <p><strong>₪49</strong></p>

              <button type="button">🛒 Add to Cart</button>

              <button type="button" data-product-action="compare" aria-label="Compare product">⇄</button>
            </article>

            <article>

              <img src="/img/S21CSX346-studiot.webp" alt="Water Bottle" width="180" />

              <button type="button">♡</button>

              <p>HYDRO FLASK</p>

              <h3>Water Bottle</h3>

              <p>
                ★★★★★
                <strong>4.5</strong>
                <small>(35)</small>
              </p>

              <p>Accessories</p>

              <p><strong>₪79</strong></p>

              <button type="button">🛒 Add to Cart</button>

              <button type="button" data-product-action="compare" aria-label="Compare product">⇄</button>
            </article>
          </section>
        </main>
    );
}
