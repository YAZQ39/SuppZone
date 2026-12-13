import { useEffect } from "react";
import { submitContact } from "./check";

export function Contact() {
    //  للتحقق من نموذج التواصل
    function submitContact(event) {
        // منع إعادة تحميل الصفحة
        event.preventDefault();

        // لاختيار العناصر
        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const messageInput = document.getElementById("message");
        const result = document.getElementById("formResult");

        // عشان اقرء القيم
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        if (name === "" || email === "" || message === "") {
            result.textContent = "All fields are required!";
            result.style.color = "red";
        } else if (!emailInput.validity.valid) {
            result.textContent = "Enter a valid email address!";
            result.style.color = "red";
        } else {
            result.textContent = "Thank you, " + name + "! Your message is valid.";
            result.style.color = "#c5f52b";

            // تفريغ الخانات
            nameInput.value = "";
            emailInput.value = "";
            messageInput.value = "";
        }
    }

    useEffect(function () {
        const previousTitle = document.title;
        document.title = "Contact | SuppZone";

        return function () {
            document.title = previousTitle;
        };
    }, []);

    return (
        <main className="contact-page mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">

          <section className="max-w-2xl">

            <div className="clarification mb-2 text-xs font-extrabold tracking-[0.18em] text-[#c6f135]">Support Center</div>
            <h1 className="mb-2 font-sans text-4xl font-black tracking-tight"> Contact <span className="text-[#b9f227]">Us</span></h1>

            <p className="mt-4 text-md leading-relaxed text-gray-300">Have a question about an order, supplement ingredients, or shipping?</p>
            <p className="mt-4 text-md leading-relaxed text-gray-300">Send us a message and our team will get back to you.</p>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            <section className="lg:col-span-2 bg-[#15181c] border border-white/10 rounded-2xl p-6 md:p-8">

              <h2 className="text-2xl font-bold"> Send a message </h2>
              <form onSubmit={submitContact} noValidate></form> 

              <form onSubmit={submitContact} noValidate className="flex flex-col gap-5 mt-6">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm text-gray-300"> Full Name </label>
                    <input type="text" id="name" name="name" required className="w-full bg-[#101214] border border-white/15 rounded-lg p-3 focus:outline-none focus:border-[#b9f227]" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm text-gray-300"> Email Address </label>
                    <input type="email" id="email" name="email" placeholder="you@example.com" required className="w-full bg-[#101214] border border-white/15 rounded-lg p-3 focus:outline-none focus:border-[#b9f227]" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">

                  <label htmlFor="subject" className="text-sm text-gray-300">Subject</label>
                  <select id="subject" name="subject" className="w-full bg-[#101214] border border-white/15 rounded-lg p-3 focus:outline-none focus:border-[#b9f227]">
                    <option value="order">Order & Shipping</option>
                    <option value="product">Product Question</option>
                    <option value="return">Wrong Item / Return</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm text-gray-300">Message</label>
                  <textarea id="message" name="message" rows={5} placeholder="Write your message here..." required className="w-full bg-[#101214] border border-white/15 rounded-lg p-3 focus:outline-none focus:border-[#b9f227]"></textarea>
                </div>

                <button type="submit" className="self-start bg-[#b9f227] text-black font-bold rounded-lg px-7 py-2.5 hover:brightness-110"> Send Message </button>

                <p id="formResult" className="text-sm"></p>
              </form>
            </section>

            <aside className="flex flex-col gap-4 lg:sticky lg:top-6 lg:self-start">

              <div className="bg-[#15181c] border border-white/10 rounded-2xl p-6">

                <h3 className="clarification text-lg font-bold text-[#b9f227]">Customer Support</h3>

                <p className="text-sm leading-relaxed text-gray-400 mt-2">Need quick help with your cart or an existing order? Reach us directly by email.</p>

                <p className="text-sm font-medium mt-3">support@suppzone.com</p>
              </div>

              <div className="bg-[#15181c] border border-white/10 rounded-2xl p-6">

                <h3 className="clarification text-lg font-bold text-[#b9f227]">Working Hours</h3>
                <p className="text-sm leading-relaxed text-gray-400 mt-2">
                  Saturday – Thursday<br />
                  9:00 AM – 8:00 PM
                </p>
              </div>

              <div className="bg-[#15181c] border border-white/10 rounded-2xl p-6">

                <h3 className="clarification text-lg font-bold text-[#b9f227]">Quick Answers</h3>
                <p className="text-sm leading-relaxed text-gray-400 mt-2">Looking for common questions about accounts, wishlists, or orders?</p>

                <a href="/about#faq" className="clarification inline-block text-sm text-white underline mt-3 hover:text-[#b9f227]">Visit FAQ →</a>
              </div>
            </aside>
          </div>
        </main>
    );
}