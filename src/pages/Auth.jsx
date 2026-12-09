import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { getActiveUser, login, register } from "../services/auth.js";

export function Auth() {
    const navigate = useNavigate();
    const [loginMessage, setLoginMessage] = useState("");
    const [registerMessage, setRegisterMessage] = useState("");
    const [registering, setRegistering] = useState(false);

    useEffect(function () {
        const previousTitle = document.title;
        document.title = "Login & Register | SuppZone";
        document.body.classList.add("auth-page");

        function checkRestoredSession(event) {
            if (event.persisted && getActiveUser() !== null) {
                navigate("/profile", { replace: true });
            }
        }

        window.addEventListener("pageshow", checkRestoredSession);

        return function () {
            window.removeEventListener("pageshow", checkRestoredSession);
            document.body.classList.remove("auth-page");
            document.title = previousTitle;
        };
    }, [navigate]);

    async function handleLogin(event) {
        event.preventDefault();
        const form = event.currentTarget;
        setLoginMessage("");

        const error = await login(form.elements.email.value, form.elements.password.value);

        if (error) {
            setLoginMessage(error);
            return;
        }

        navigate("/profile", { replace: true });
    }

    async function handleRegister(event) {
        event.preventDefault();
        const form = event.currentTarget;
        setRegisterMessage("");
        setRegistering(true);

        const error = await register(
            form.elements.name.value,
            form.elements.email.value,
            form.elements.password.value
        );

        if (error) {
            setRegisterMessage(error);
            setRegistering(false);
            return;
        }

        navigate("/profile", { replace: true });
    }

    if (getActiveUser() !== null) {
        return <Navigate to="/profile" replace />;
    }

    return (
        <main className="mx-auto flex min-h-[580px] w-full max-w-[1250px] items-center justify-center px-4 py-12 sm:px-5 sm:py-16 font-[Inter]">

            <section className="w-full max-w-[520px]">

                <div className="mb-6">
                    <p className="clarification mb-2 text-xs font-black uppercase tracking-[0.18em] text-[#c6f135]">Welcome</p>

                    <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Account access</h1>

                    <p className="mt-3 text-sm leading-6 text-[#a0a5ac]">Sign in or create an account to continue.</p>

                </div>

                <div role="group" aria-label="Choose login or register" className="auth-card grid grid-cols-2 gap-x-2 gap-y-0 rounded-xl border border-[#30363b] bg-[#1c2024] p-5 sm:p-7">

                    <input id="auth-login" type="radio" name="auth-mode" value="login" defaultChecked className="peer/login sr-only" />
                    <input id="auth-register" type="radio" name="auth-mode" value="register" className="peer/register sr-only" />

                    <label htmlFor="auth-login" className="flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-[#30363b] bg-[#101214] px-3 text-sm font-bold text-[#a0a5ac] transition peer-checked/login:border-[#c6f135] peer-checked/login:bg-[#c6f135] peer-checked/login:text-[#101214] peer-focus-visible/login:ring-2 peer-focus-visible/login:ring-[#c6f135]">Login</label>
                    <label htmlFor="auth-register" className="flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-[#30363b] bg-[#101214] px-3 text-sm font-bold text-[#a0a5ac] transition peer-checked/register:border-[#c6f135] peer-checked/register:bg-[#c6f135] peer-checked/register:text-[#101214] peer-focus-visible/register:ring-2 peer-focus-visible/register:ring-[#c6f135]">Register</label>

                    <section className="col-span-2 mt-6 hidden peer-checked/login:block" aria-labelledby="login-heading">

                        <h2 id="login-heading" className="mb-1 text-lg font-bold text-white">Welcome back</h2>
                        <p className="mb-5 text-sm text-[#a0a5ac]">Please sign in to continue.</p>

                        <form id="login-form" method="post" onSubmit={handleLogin}>
                            <div className="space-y-4">

                                <div>
                                    <label htmlFor="login-email" className="mb-2 block text-sm font-semibold text-[#e5e7e8]">Email</label>

                                    <input id="login-email" name="email" type="email" autoComplete="email" placeholder="Enter your email" required pattern="[^@\s]+@[^@\s]+\.[^@\s]+" title="Enter an email address like name@example.com" className="min-h-12 w-full rounded-lg border border-[#30363b] bg-[#101214] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#737b83] focus:border-[#c6f135]" />
                                </div>

                                <div>
                                    <label htmlFor="login-password" className="mb-2 block text-sm font-semibold text-[#e5e7e8]">Password</label>

                                    <input id="login-password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required className="min-h-12 w-full rounded-lg border border-[#30363b] bg-[#101214] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#737b83] focus:border-[#c6f135]" />
                                </div>

                            </div>

                            <button type="submit" className="mt-6 min-h-12 w-full rounded-lg bg-[#c6f135] px-4 py-3 text-sm font-black uppercase tracking-wide text-[#101214] transition hover:brightness-95"> Login </button>
                            <p id="login-message" role="alert" className="mt-3 text-sm text-red-400">{loginMessage}</p>
                        </form>

                    </section>

                    <section className="col-span-2 mt-6 hidden peer-checked/register:block" aria-labelledby="register-heading">

                        <h2 id="register-heading" className="mb-1 text-lg font-bold text-white"> Create your account </h2>
                        <p className="mb-5 text-sm text-[#a0a5ac]"> Enter your details to get started.</p>

                        <form id="register-form" method="post" onSubmit={handleRegister}>
                            <div className="space-y-4">

                                <div>
                                    <label htmlFor="register-name" className="mb-2 block text-sm font-semibold text-[#e5e7e8]"> Name </label>

                                    <input id="register-name" name="name" type="text" autoComplete="name" placeholder="Your name" required className="min-h-12 w-full rounded-lg border border-[#30363b] bg-[#101214] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#737b83] focus:border-[#c6f135]" />
                                </div>

                                <div>
                                    <label htmlFor="register-email" className="mb-2 block text-sm font-semibold text-[#e5e7e8]"> Email </label>

                                    <input id="register-email" name="email" type="email" autoComplete="email" placeholder="Enter your email" required pattern="[^@\s]+@[^@\s]+\.[^@\s]+" title="Enter an email address like name@example.com" className="min-h-12 w-full rounded-lg border border-[#30363b] bg-[#101214] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#737b83] focus:border-[#c6f135]" />
                                </div>

                                <div>
                                    <label htmlFor="register-password" className="mb-2 block text-sm font-semibold text-[#e5e7e8]"> Password </label>

                                    <input id="register-password" name="password" type="password" autoComplete="new-password" placeholder="Create a password" required minLength={8} className="min-h-12 w-full rounded-lg border border-[#30363b] bg-[#101214] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#737b83] focus:border-[#c6f135]" />
                                </div>

                            </div>

                            <button type="submit" className="mt-6 min-h-12 w-full rounded-lg bg-[#c6f135] px-4 py-3 text-sm font-black uppercase tracking-wide text-[#101214] transition hover:brightness-95" disabled={registering}>Create account </button>
                            <p id="register-message" role="alert" className="mt-3 text-sm text-red-400">{registerMessage}</p>
                        </form>

                    </section>

                    <p className="col-span-2 mt-6 border-t border-[#30363b] pt-5 text-center text-xs leading-6 text-[#a0a5ac]"> Your account, all in one place. Sign in to access your personal dashboard.</p>

                </div>

            </section>

        </main>
    );
}
