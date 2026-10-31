import { Link, useSearchParams } from "react-router-dom";
import RegisterForm from "../../components/auth/RegisterForm.jsx";

const ROLE_LABELS = { customer: "Customer", merchant: "Merchant" };

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "customer";
  const roleLabel = ROLE_LABELS[role] || "Customer";

  return (
    <div className="card">
      <h1 className="text-2xl font-semibold">Create your {roleLabel} account</h1>
      <p className="mt-1 text-sm text-muted-foreground">It takes less than a minute.</p>
      <RegisterForm role={role} />
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to={`/login?role=${role}`} className="font-medium text-foreground">Login</Link>
      </p>
    </div>
  );
}
