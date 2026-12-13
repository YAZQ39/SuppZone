import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate, Outlet, useMatch } from "react-router";
import { loadProducts } from "../js/data_products.js";
import { getActiveUser } from "./services/auth.js";

import { Header } from "./components/header.jsx";
import { Footer } from "./components/footer.jsx";
import { Home, HomeToast } from "./pages/Home.jsx";
import { Product } from "./pages/Product.jsx";

import { Auth } from "./pages/Auth.jsx";
import { Profile } from "./pages/Profile.jsx";
import { CheckoutInfo } from "./pages/CheckoutInfo.jsx";
import { CheckoutReview } from "./pages/CheckoutReview.jsx";
import { CheckoutPayment } from "./pages/CheckoutPayment.jsx";
import { CheckoutConfirmation } from "./pages/CheckoutConfirmation.jsx";

import { About } from "./pages/About.jsx";
import { Contact } from "./pages/Contact.jsx";
import { PrivacyPolicy } from "./pages/PrivacyPolicy.jsx";
import { TermsOfService } from "./pages/TermsOfService.jsx";

import { Cart } from "./pages/Cart.jsx";
import { Wishlist } from "./pages/Wishlist.jsx";
import { OrderHistory } from "./pages/OrderHistory.jsx";

import { Shop } from "./pages/Shop.jsx";
import { Vitamins } from "./pages/Vitamins.jsx";
import { Supplements } from "./pages/Supplements.jsx";
import { SportWear } from "./pages/SportWear.jsx";
import { Equipment } from "./pages/Equipment.jsx";
import { Accessories } from "./pages/Accessories.jsx";

import { Compare } from "./pages/Compare.jsx";

function RequireAccount() {
    const isOrderHistory = useMatch("/order-history");
    const user = getActiveUser();

    useEffect(function () {
        function checkRestoredAccount(event) {
            if (event.persisted && getActiveUser() !== user) {
                window.location.reload();
            }
        }

        window.addEventListener("pageshow", checkRestoredAccount);
        return function () {
            window.removeEventListener("pageshow", checkRestoredAccount);
        };
    }, [user]);

    if (user === null) {
        const next = isOrderHistory ? "orders" : "checkout";
        return <Navigate to={"/auth?next=" + next} replace />;
    }

    return <Outlet />;
}

function App() {
    useEffect(function () {
        import("../js/app.js");
    }, []);

    return (
        <>
            <div id="site-header"><Header/></div>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/index.html" element={<Home />} />
                <Route path="/product" element={<Product />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/profile" element={<Profile />} />
                <Route element={<RequireAccount />}>
                    <Route path="/checkout/info" element={<CheckoutInfo />} />
                    <Route path="/checkout/review" element={<CheckoutReview />} />
                    <Route path="/checkout/payment" element={<CheckoutPayment />} />
                    <Route path="/checkout/confirmation" element={<CheckoutConfirmation />} />
                    <Route path="/order-history" element={<OrderHistory />} />
                </Route>

                <Route path="/about" element={<About />} />
                <Route path="/contact-us" element={<Contact />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-of-service" element={<TermsOfService />} />

                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/compare" element={<Compare />} />

                <Route path="/shop" element={<Shop />} />
                <Route path="/shop/vitamins" element={<Vitamins />} />
                <Route path="/shop/supplements" element={<Supplements />} />
                <Route path="/shop/sport-wear" element={<SportWear />} />
                <Route path="/shop/equipment" element={<Equipment />} />
                <Route path="/shop/accessories" element={<Accessories />} />

            </Routes>

            <div id="site-footer"><Footer/></div>

            <HomeToast/>
        </>
    );
}

async function startSite() {
    await loadProducts();

    createRoot(document.getElementById("root")).render(
        <BrowserRouter>
            <App />
        </BrowserRouter>
    );
}

startSite();