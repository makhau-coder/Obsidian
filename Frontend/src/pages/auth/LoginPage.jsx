import { Link, useSearchParams } from "react-router-dom";
import LoginForm from "../../components/auth/LoginForm.jsx";

const ROLE_LABELS = { customer: "Customer", merchant: "Merchant", admin: "Admin" };

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "customer";
  const roleLabel = ROLE_LABELS[role] || "Customer";

  return (
    <div className="card">
      <h1 className="text-2xl font-semibold">Welcome back, {roleLabel}</h1>
      <p className="mt-1 text-sm text-muted-foreground">Sign in to continue.</p>
      <LoginForm role={role} />
      {role !== "admin" && (
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link to={`/register?role=${role}`} className="font-medium text-foreground">Register</Link>
        </p>
      )}
    </div>
  );
}
