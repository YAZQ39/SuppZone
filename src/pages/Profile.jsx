import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { getActiveUser, loadProfile, profileFields, saveProfile, signOut } from "../services/auth.js";
import { readOrders } from "../services/services_storage.js";
import { formatPrice } from "../services/checkoutTotals.js";

export function Profile() {
    const navigate = useNavigate();
    const user = getActiveUser();

    const [profile, setProfile] = useState(function () {
        if (user === null) return null;
        return loadProfile(user);
    });

    const [fields, setFields] = useState(profile);
    const [status, setStatus] = useState("Your profile changes are saved in this browser.");

    useEffect(function () {
        const previousTitle = document.title;
        document.title = "My Profile | SuppZone";
        document.body.classList.add("auth-page");

        function checkRestoredSession(event) {
            if (event.persisted && getActiveUser() !== user) {
                window.location.reload();
            }
        }

        window.addEventListener("pageshow", checkRestoredSession);

        return function () {
            window.removeEventListener("pageshow", checkRestoredSession);
            document.body.classList.remove("auth-page");
            document.title = previousTitle;
        };
    }, [user]);

    function changeField(event) {
        const name = event.target.name;
        const value = event.target.value;

        setFields(function (previous) {
            const updated = { ...previous };
            updated[name] = value;
            return updated;
        });
    }

    function handleSave(event) {
        event.preventDefault();

        const updated = {};
        for (const field of profileFields) {
            updated[field] = fields[field].trim();
        }

        const error = saveProfile(user, updated);
        if (error) {
            setStatus(error);
            return;
        }

        setProfile(updated);
        setFields(updated);
        setStatus("Changes saved.");
    }

    function handleSignOut(event) {
        event.preventDefault();
        signOut();
        navigate("/auth", { replace: true });
    }

    if (user === null || profile === null) {
        return <Navigate to="/auth" replace />;
    }

    const firstName = profile["first-name"];
    const lastName = profile["last-name"];
    const fullName = (firstName + " " + lastName).trim();
    const initials = (firstName.charAt(0) + lastName.charAt(0)).toUpperCase();
    const orders = readOrders();

    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-10 px-4 py-10 md:px-5 font-[Inter]">

          <div>
            <p className="clarification text-xs font-bold uppercase tracking-wider text-[#c6f135]">YOUR ACCOUNT</p>
            <h1 className="mb-2 font-sans text-4xl font-black tracking-tight">My profile</h1>
            <p className="mt-2 text-sm text-zinc-400">Manage your personal details, addresses, and orders.</p>
          </div>

          <div className="grid items-start gap-5 md:grid-cols-4">
            <aside className="min-w-0 md:sticky md:top-5 md:grid md:self-stretch">
              <div className="profile-card rounded-2xl border border-zinc-800 bg-zinc-900">

                <section>

                  <div className="profile-divider flex items-center gap-3 border-b border-zinc-800 p-4">
                    <span id="profile-initials" aria-hidden="true" className="profile-selected grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-zinc-950 font-bold">{initials}</span>

                    <div className="min-w-0">
                      <p id="profile-display-name" className="text-sm font-bold">{fullName}</p>
                      <p id="profile-display-email" className="profile-muted mt-1 break-all text-xs text-zinc-400">{profile.email}</p>
                    </div>
                  </div>
                </section>

                <nav aria-label="Profile sections" className="space-y-1 p-2">

                  <a href="#personal-information" className="clarification profile-selected block rounded-lg px-3 py-2.5 text-sm font-semibold text-zinc-400 group-has-[#personal-information:target]:text-[#c6f135]"><span aria-hidden="true">◉</span> Personal information</a>

                  <a href="#recent-orders" className="clarification profile-muted block rounded-lg px-3 py-2.5 text-sm font-semibold text-zinc-400 group-has-[#recent-orders:target]:text-[#c6f135]"><span aria-hidden="true">▤</span> Recent orders</a>

                  <a id="sign-out" href="/auth" onClick={handleSignOut} className="profile-sign-out block rounded-lg px-3 py-2.5 text-sm font-semibold text-red-400">
                    <span>Sign out</span>
                  </a>
                </nav>

                <div className="space-y-2 border-t border-zinc-800 p-4">
                  <p className="text-sm font-semibold">Need help?</p>
                  <p className="text-xs leading-5 text-zinc-400">Our team is here if you have questions about your account.</p>
                  <a href="/about" className="clarification inline-block text-xs font-semibold text-[#c6f135] hover:underline">Contact support →</a>
                </div>
              </div>
            </aside>

            <div className="min-w-0 space-y-4 md:contents md:space-y-0">

              <section id="personal-information" aria-labelledby="personal-heading" className="profile-card flex min-w-0 scroll-mt-4 flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-5 sm:p-6 md:col-span-3 md:self-stretch">

                <div className="flex flex-wrap items-start justify-between gap-3">

                  <div>
                    <h2 id="personal-heading" className="text-xl font-bold">Personal information</h2>
                    <p className="mt-1 text-sm text-zinc-400">Update the details associated with your account.</p>
                  </div>
                  <span className="text-xs font-medium text-zinc-400">Account details</span>
                </div>

                <form id="profile-form" method="post" onSubmit={handleSave} className="mt-5 flex flex-1 flex-col gap-4">

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label htmlFor="first-name" className="mb-2 block text-sm font-semibold">First name</label>
                      <input id="first-name" name="first-name" value={fields["first-name"]} onChange={changeField} type="text" autoComplete="given-name" className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-[#c6f135] focus:ring-1 focus:ring-[#c6f135]" />
                    </div>

                    <div className="min-w-0">
                      <label htmlFor="last-name" className="mb-2 block text-sm font-semibold">Last name</label>
                      <input id="last-name" name="last-name" value={fields["last-name"]} onChange={changeField} type="text" autoComplete="family-name" className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-[#c6f135] focus:ring-1 focus:ring-[#c6f135]" />
                    </div>

                    <div className="min-w-0">
                      <label htmlFor="email" className="mb-2 block text-sm font-semibold">Email address</label>
                      <input id="email" name="email" value={fields["email"]} onChange={changeField} type="email" autoComplete="email" className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-[#c6f135] focus:ring-1 focus:ring-[#c6f135]" />
                    </div>

                    <div className="min-w-0">
                      <label htmlFor="phone" className="mb-2 block text-sm font-semibold">Phone number</label>
                      <input id="phone" name="phone" value={fields["phone"]} onChange={changeField} type="tel" autoComplete="tel" className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-[#c6f135] focus:ring-1 focus:ring-[#c6f135]" />
                    </div>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                    <p id="profile-save-status" role="status" className="text-xs text-zinc-400">{status}</p>
                    <button type="submit" className="ml-auto rounded-lg bg-[#c6f135] px-4 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-[#a8d02b]">Save changes</button>
                  </div>
                </form>
              </section>

              <section id="recent-orders" aria-labelledby="orders-heading" className="min-w-0 scroll-mt-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 sm:p-6 md:col-span-3 md:col-start-2">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 id="orders-heading" className="text-xl font-bold">Recent orders</h2>
                    <p className="mt-1 text-sm text-zinc-400">A quick look at your latest purchases.</p>
                  </div>
                  <a href="/" className="shop-again clarification rounded-xl border border-[#30363b] px-4 py-2 text-sm font-semibold text-[#c6f135] no-underline transition hover:border-[#c6f135]">Shop again</a>
                </div>

                <div className="mt-4 overflow-x-auto rounded-lg border border-zinc-800">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-zinc-800 bg-zinc-950 text-zinc-400">
                      <tr>
                        <th scope="col" className="whitespace-nowrap px-3 py-2 text-xs font-semibold">Order</th>
                        <th scope="col" className="whitespace-nowrap px-3 py-2 text-xs font-semibold">Date</th>
                        <th scope="col" className="whitespace-nowrap px-3 py-2 text-xs font-semibold">Status</th>
                        <th scope="col" className="whitespace-nowrap px-3 py-2 text-xs font-semibold">Total</th>
                      </tr>
                    </thead>

                    <tbody id="orders-list">
                      {orders.length === 0 && (
                        <tr>
                          <td colSpan="4" className="px-3 py-4 text-zinc-400">No orders yet.</td>
                        </tr>
                      )}

                      {orders.map(function (order) {
                        const date = new Date(order.date).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric"
                        });

                        return (
                          <tr key={order.number} className="border-t border-zinc-800">
                            <td className="whitespace-nowrap px-3 py-3">
                              <a href={"/order-history#order-" + encodeURIComponent(order.number)} className="font-semibold underline hover:text-[#c6f135]">{order.number}</a>
                            </td>
                            <td className="whitespace-nowrap px-3 py-3">{date}</td>
                            <td className="whitespace-nowrap px-3 py-3">{order.status}</td>
                            <td className="whitespace-nowrap px-3 py-3 font-semibold">{formatPrice(order.total)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <p className="mt-3 text-xs text-zinc-400">Orders completed on this device appear here.</p>
              </section>
            </div>
          </div>
        </main>
    );
}
