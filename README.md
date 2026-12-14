SuppZone
========

SuppZone is a responsive online storefront for supplements, vitamins, sportswear, and fitness equipment. It brings the catalog, wishlist, cart, and checkout together in one shopping flow.

**[Visit the storefront →](https://exquisite-profiterole-c3f979.netlify.app/)** · [Browse the catalog](https://exquisite-profiterole-c3f979.netlify.app/shop)

What you can do
---------------

| Area | Features |
| --- | --- |
| **Browse** | Explore product categories, filter by brand, sort results, and open product details. |
| **Save and shop** | Keep a wishlist, move saved items to the cart, and adjust quantities before checkout. |
| **Manage your account** | Update your profile, review your order before placing it, and revisit past orders. |

The layout adapts to phones and larger screens, with light and dark themes throughout the store.

Built with
----------

React handles the interface, React Router connects the pages, and Tailwind CSS styles the layout. Vite runs the development server and builds the site. The catalog loads from Mocki and falls back to the included product data if the API is unavailable.

[Explore the project architecture →](https://gitdiagram.com/yazq39/suppzone)

Run locally
-----------

With Node.js 22.12 or later, run these commands from the project folder.

```bash
npm install
npm run dev
```

Open the local address shown in the terminal. To build the site, run `npx vite build`.

Project status
--------------

SuppZone is in active development. Account information and order history are currently stored in the browser.
