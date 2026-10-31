import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import FormField from "../forms/FormField.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { login } from "../../api/auth.api.js";

const ROLE_REDIRECTS = {
  admin:    "/admin/dashboard",
  merchant: "/merchant/dashboard",
  customer: "/customer/home",
};

export default function LoginForm({ role = "customer" }) {
    const { saveToken } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const mutation = useMutation({
        mutationFn: () => login({ user_email: email, user_password: password }),
        onSuccess: (data) => {
            saveToken(data.accessToken);
            navigate(ROLE_REDIRECTS[role] || "/customer/home");
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        mutation.mutate();
    };

    return (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <FormField
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <FormField
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            {mutation.isError && (
                <p className="text-sm" style={{ color: "var(--danger)" }}>
                    {mutation.error?.message || "Login failed"}
                </p>
            )}
            <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={mutation.isPending}
            >
                {mutation.isPending ? "Signing in…" : "Login"}
            </button>
        </form>
    );
}
