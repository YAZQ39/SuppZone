export function SportWear() {
    return (
        <main className="page-shell" id="app">

            <div className="eyebrow">STORE</div>

            <h1 className="page-title">Sportswear</h1>

            <p className="muted">Browse the Sportswear collection.</p>

            <div className="toolbar shop-toolbar">

                <input
                    type="search"
                    id="search"
                    placeholder="Search products or brands"
                    aria-label="Search products or brands"
         />

                <select id="category" aria-label="Filter by category" defaultValue="Sportswear">

                    <option value="">All categories</option>
                    <option value="Vitamins">Vitamins</option>
                    <option value="Supplements">Supplements</option>
                    <option value="Sportswear">Sportswear</option>
                    <option value="Equipment">Equipment</option>
                    <option value="Accessories">Accessories</option>

                </select>

                <select id="brand" aria-label="Filter by brand">

                    <option value="">All brands</option>
                    <option>UNDER ARMOUR</option>
                    <option>ADIDAS</option>
                    <option>MOTIONLAB</option>

                </select>

                <select id="sort" aria-label="Sort products">

                    <option value="">Featured order</option>
                    <option value="low">Price: low to high</option>
                    <option value="high">Price: high to low</option>
                    <option value="name">Name A-Z</option>

                </select>

            </div>

            <div className="shop-intro-strip">

                <span>Showing a curated demo catalog</span>

                <span>3 products</span>

            </div>

            <div id="product-results">

                <div className="grid">

                    <article className="product-card">

                        <div className="product-image">

                            <a className="product-image-link" href="/product">

                                <img src="/img/images.jpg" alt="Training T-Shirt" loading="lazy" />

                            </a>

                            <button className="product-quick-wish" type="button" aria-label="Add to wishlist">♡</button>

                        </div>


                        <div className="product-info">

                            <div className="product-brand">UNDER ARMOUR</div>

                            <a href="/product" className="product-name">
                                Training T-Shirt
                            </a>

                            <div className="product-rating">

                                <span className="rating-stars">★★★★★</span>

                                <span className="rating-value">4.6</span>

                                <span className="rating-count">(42)</span>

                            </div>

                            <div className="product-category-label">
                                Sportswear
                            </div>

                            <div className="product-price-row">

                                <span className="price">₪89</span>

                            </div>

                            <div className="product-actions">

                                <button className="btn btn-primary btn-small" type="button">
                                    🛒 Add to Cart
                                </button>

                                <button className="btn btn-secondary btn-small" type="button">
                                    ⇄
                                </button>

                            </div>

                        </div>

                    </article>




                    <article className="product-card">

                        <div className="product-image">

                            <a className="product-image-link" href="/product">

                                <img src="/img/images (1).jpg" alt="Zip Training Hoodie" loading="lazy" />

                            </a>

                            <button className="product-quick-wish" type="button" aria-label="Add to wishlist">♡</button>

                        </div>


                        <div className="product-info">

                            <div className="product-brand">ADIDAS</div>

                            <a href="/product" className="product-name">
                                Zip Training Hoodie
                            </a>

                            <div className="product-rating">

                                <span className="rating-stars">★★★★★</span>

                                <span className="rating-value">4.6</span>

                                <span className="rating-count">(6)</span>

                            </div>

                            <div className="product-category-label">
                                Sportswear
                            </div>

                            <div className="product-price-row">

                                <span className="price">₪179</span>

                            </div>

                            <div className="product-actions">

                                <button className="btn btn-primary btn-small" type="button">
                                    🛒 Add to Cart
                                </button>

                                <button className="btn btn-secondary btn-small" type="button">
                                    ⇄
                                </button>

                            </div>

                        </div>

                    </article>

                    <article className="product-card">

                        <div className="product-image">

                            <a className="product-image-link" href="/product">

                                <img src="/img/61hXuqNLQIL._AC_UY1000_.jpg" alt="Sports Training Shorts" loading="lazy" />

                            </a>

                            <button className="product-quick-wish" type="button" aria-label="Add to wishlist">♡</button>

                        </div>


                        <div className="product-info">

                            <div className="product-brand">MOTIONLAB</div>

                            <a href="/product" className="product-name">
                                Sports Training Shorts
                            </a>

                            <div className="product-rating">

                                <span className="rating-stars">★★★★★</span>
                                <span className="rating-value">4.5</span>
                                <span className="rating-count">(4)</span>

                            </div>

                            <div className="product-category-label">
                                Sportswear
                            </div>

                            <div className="product-price-row">

                                <span className="price">₪69</span>

                            </div>

                            <div className="product-actions">

                                <button className="btn btn-primary btn-small" type="button">
                                    🛒 Add to Cart
                                </button>
                                <button className="btn btn-secondary btn-small" type="button">
                                    ⇄
                                </button>

                            </div>
                        </div>
                    </article>
                </div>
            </div>
            </main>
    );
}
