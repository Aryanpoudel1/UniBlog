import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/input";
import symbol from "../assets/symbol.svg";

export default function Signup() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [errors, setErrors] = useState({});

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((currentForm) => ({ ...currentForm, [name]: value }));
        setErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        const nextErrors = {};

        if (!form.fullName.trim()) nextErrors.fullName = "Enter your name";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            nextErrors.email = "Enter a valid email address";
        }
        if (form.password.length < 8) {
            nextErrors.password = "Password must be at least 8 characters";
        }
        if (form.confirmPassword !== form.password) {
            nextErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;
        navigate("/login", {
            replace: true,
            state: {
                registrationSuccess: true,
                registeredUser: {
                    fullName: form.fullName.trim(),
                    email: form.email.trim(),
                },
                registeredCredentials: {
                    email: form.email.trim(),
                    password: form.password,
                },
            },
        });
    }

    return (
        <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                <img src={symbol} alt="UniBlog" className="mb-8 h-12 w-auto" />
                <p className="text-xs font-bold uppercase tracking-[0.18cm] text-moss-600">
                    Blog and File Sharing System
                </p>
                <h1 className="mt-2 font-display text-3xl font-semibold">Create your account</h1>
                <p className="mt-2 text-sm text-ink/55">Join UniBlog to get started</p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
                    <Input
                        label="Full name"
                        type="text"
                        name="fullName"
                        autoComplete="name"
                        placeholder="Enter your name"
                        value={form.fullName}
                        onChange={handleChange}
                        error={errors.fullName}
                    />
                    <Input
                        label="Email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                        error={errors.email}
                    />
                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        autoComplete="new-password"
                        placeholder="At least 8 characters"
                        value={form.password}
                        onChange={handleChange}
                        error={errors.password}
                    />
                    <Input
                        label="Confirm password"
                        type="password"
                        name="confirmPassword"
                        autoComplete="new-password"
                        placeholder="Enter your password again"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        error={errors.confirmPassword}
                    />
                    <div className="pt-1">
                        <Button type="submit" className="w-full" size="lg">
                            Create account
                        </Button>
                    </div>
                </form>

                <p className="mt-6 text-center text-sm text-ink/55">
                    Already have an account?{" "}
                    <Link to="/login" className="font-semibold text-moss-700 hover:underline">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}
