import { useAuth } from "@/contexts/AuthContext";
import LoginForm from "@/features/auth/components/LoginForm";
import { Navigate } from "react-router";

export default function Login() {
  const { user } = useAuth();
  if (user) {
    return <Navigate to="/rentals" />;
  }
  return <LoginForm />;
}
