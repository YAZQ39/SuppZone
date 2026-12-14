export function CatalogFilterBox({ searchId = "catalog-search", searchName, placeholder = "Product or brand" }) {
    return (
        <div className="catalog-filter-box" role="search">
          <label className="catalog-filter-label catalog-filter-search" htmlFor={searchId}>
            Search products
            <span className="catalog-search-input">
              <span className="catalog-search-icon" aria-hidden="true"></span>
              <input id={searchId} name={searchName} type="search" placeholder={placeholder} data-catalog-search readOnly />
            </span>
          </label>

          <details>
            <summary className="catalog-filter-toggle">
              <span className="catalog-filter-icon" aria-hidden="true"></span>
              Filters
            </summary>

            <div className="catalog-filter-fields">
              <label htmlFor="catalog-brand" className="catalog-filter-label">
                Brand
                <select id="catalog-brand">
                  <option value="">All brands</option>
                </select>
              </label>

              <label htmlFor="catalog-sort" className="catalog-filter-label">
                Sort by
                <select id="catalog-sort">
                  <option value="recommended">Recommended</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="name">Name: A to Z</option>
                  <option value="rating">Highest rated</option>
                </select>
              </label>
            </div>
          </details>
        </div>
    );
}
