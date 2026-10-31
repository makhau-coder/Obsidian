import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import FormField from "../forms/FormField.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { register } from "../../api/auth.api.js";

const ROLE_REDIRECTS = {
  admin:    "/admin/dashboard",
  merchant: "/merchant/dashboard",
  customer: "/customer/home",
};

export default function RegisterForm({ role = "customer" }) {
  const { saveToken } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    user_firstname: "", user_lastname: "",
    user_gender: "MALE", user_phone: "",
    user_email: "", user_password: "", confirm_password: "",
  });

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const mutation = useMutation({
    mutationFn: () => register({
      user_firstname: form.user_firstname,
      user_lastname: form.user_lastname,
      user_gender: form.user_gender,
      user_phone: form.user_phone,
      user_email: form.user_email,
      user_password: form.user_password,
      user_role: role.toUpperCase(),
    }),
    onSuccess: (data) => {
      saveToken(data.accessToken);
      navigate(ROLE_REDIRECTS[role] || "/customer/home");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.user_password !== form.confirm_password) return;
    mutation.mutate();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="First name" value={form.user_firstname} onChange={set("user_firstname")} />
        <FormField label="Last name"  value={form.user_lastname}  onChange={set("user_lastname")} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Gender" value={form.user_gender} options={["MALE", "FEMALE", "OTHERS"]} onChange={set("user_gender")} />
        <FormField label="Phone"  value={form.user_phone}  onChange={set("user_phone")} />
      </div>
      <FormField label="Email" type="email" value={form.user_email} onChange={set("user_email")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Password"         type="password" value={form.user_password}         onChange={set("user_password")} />
        <FormField label="Confirm password" type="password" value={form.confirm_password}      onChange={set("confirm_password")} />
      </div>
      {form.user_password && form.confirm_password && form.user_password !== form.confirm_password && (
        <p className="text-sm" style={{ color: "var(--danger)" }}>Passwords do not match</p>
      )}
      {mutation.isError && (
        <p className="text-sm" style={{ color: "var(--danger)" }}>{mutation.error?.message || "Registration failed"}</p>
      )}
      <button type="submit" className="btn btn-primary w-full" disabled={mutation.isPending}>
        {mutation.isPending ? "Creating account…" : "Register"}
      </button>
    </form>
  );
}
