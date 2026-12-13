export function CatalogFilterBox({ searchId, searchName, placeholder = "Product or brand", children }) {
    return (
        <div className="catalog-filter-box">
          <label className="catalog-filter-label catalog-filter-search" htmlFor={searchId}>
            Search products
            <span className="catalog-search-input">
              <span className="catalog-search-icon" aria-hidden="true"></span>
              <input id={searchId} name={searchName} type="search" placeholder={placeholder} />
            </span>
          </label>

          <details>
            <summary className="catalog-filter-toggle">
              <span className="catalog-filter-icon" aria-hidden="true"></span>
              Filters
            </summary>

            <div className="catalog-filter-fields">
              {children}
            </div>
          </details>
        </div>
    );
}
