import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Input from "../components/input";
import Button from "../components/Button";
import symbol from "../assets/symbol.svg";

export default function Login() {
    const location = useLocation();
    const navigate = useNavigate();
    const registeredCredentials = location.state?.registeredCredentials;
    const registeredUser = location.state?.registeredUser;
    const [form, setForm] = useState(() => ({
        email: registeredCredentials?.email ?? "",
        password: registeredCredentials?.password ?? "",
    }));
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("idle");

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((currentForm) => ({ ...currentForm, [name]: value }));
        if (errors[name]) setErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
        setStatus("idle");
    }
    function validate() {
        const next = {};
        if (!form.email.includes("@")) next.email = "Email must be valid";
        if (form.password.length < 8) next.password = "Password must be at least 8 characters";
        return next;
    }
    function handleSubmit(e) {
        e.preventDefault();
        const next = validate();
        setErrors(next);
        if (Object.keys(next).length > 0) return;
        setStatus("submitting");
        setTimeout(() => {
            if (!registeredCredentials) {
                setStatus("unregistered");
                return;
            }

            if (
                form.email !== registeredCredentials.email ||
                form.password !== registeredCredentials.password
            ) {
                setStatus("invalid");
                return;
            }

            navigate("/home", {
                replace: true,
                state: {
                    loginSuccess: true,
                    registeredUser: registeredUser ?? {
                        fullName: "",
                        email: registeredCredentials.email,
                    },
                    registeredCredentials,
                },
            });
            setStatus("success");
        }, 500);
    }
    return (
        <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center px-4 py-12">
            <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
                <section className="flex flex-col items-center justify-center rounded-2xl bg-moss-50 px-8 py-12 text-center md:items-start md:text-left">
                    <img src={symbol} alt="UniBlog" className="mb-8 h-48 w-auto self-center" />
                     <h1 className="font-display text-3xl font-semibold" style={{"textAlign": "center", "paddingLeft": "150px"}}>UniBlog</h1>
                    <p className="text-sm font-bold uppercase tracking-[0.18cm] text-moss-600">
                        Blog and File Sharing System
                    </p>
                </section>

                <div className="mx-auto w-full max-w-md">
                    <h1 className="font-display text-3xl font-semibold">Welcome</h1>
                    <p className="mt-2 text-sm text-ink/55">Sign in to continue</p>
                    <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
                        <Input label="Email" type="email" name="email" autoComplete="email" placeholder="Enter your email" value={form.email} onChange={handleChange} error={errors.email}/>
                        <Input label="Password" type="password" name="password" autoComplete="current-password" placeholder="Enter your password, minimum 8 characters" value={form.password} onChange={handleChange} error={errors.password}/>
                        <div className="pt-1">
                            <Button type="submit" className="w-full" size="lg" loading={status === "submitting"}>{status === "submitting" ? "Signing in..." : "Sign in"}</Button>
                        </div>
                    </form>
                    {(status === "success" || status === "invalid" || status === "unregistered" ||
                        (location.state?.registrationSuccess && status === "idle")) && (
                        <div
                            className="mt-5 rounded-lg border border-moss-100 bg-moss-50 px-4 py-3 text-sm text-moss-700"
                            role="status"
                        >
                            {status === "success" || location.state?.loginSuccess
                                ? "Login successful."
                                : status === "invalid"
                                    ? "The email or password does not match the account created in this session."
                                    : status === "unregistered"
                                        ? "This account is not registered. Create an account first."
                                        : "Account created successfully. Please sign in to continue."}
                        </div>
                    )}
                    <p className="mt-6 text-center text-sm text-ink/55">
                        Don&apos;t have an account?{" "}
                        <Link to="/signup" className="font-semibold text-moss-700 hover:underline">
                            Create an account
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
