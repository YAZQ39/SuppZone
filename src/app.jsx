import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";

import { Header } from "./components/header.jsx";
import { Footer } from "./components/footer.jsx";
import { Home, HomeToast } from "./pages/Home.jsx";
import { Product } from "./pages/Product.jsx";

import { Auth } from "./pages/Auth.jsx";
import { Profile } from "./pages/Profile.jsx";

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