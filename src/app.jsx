import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";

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
import { Contact } from "./pages/Contact.jsx";

function App() {
    useEffect(function () {
        import("../js/app.js");
    }, []);

    return (
        <>
            <div id="site-header">
                <Header />
            </div>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/index.html" element={<Home />} />
                <Route path="/product" element={<Product />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/checkout/info" element={<CheckoutInfo />} />
                <Route path="/checkout/review" element={<CheckoutReview />} />
                <Route path="/checkout/payment" element={<CheckoutPayment />} />
                <Route path="/checkout/confirmation" element={<CheckoutConfirmation />} />
                <Route path="/contact-us" element={<Contact />} />
            </Routes>

            <div id="site-footer">
                <Footer />
            </div>

            <HomeToast />
        </>
    );
}

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <App />
    </BrowserRouter>
);